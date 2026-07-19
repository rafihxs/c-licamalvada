const screens=[...document.querySelectorAll('.screen')];
const progressFill=document.getElementById('progressFill');
const progressText=document.getElementById('progressText');
const toast=document.getElementById('toast');
let current=0;
function showToast(text){toast.textContent=text;toast.classList.remove('hidden');setTimeout(()=>toast.classList.add('hidden'),2500)}
function updateProgress(){progressFill.style.width=((current+1)/screens.length*100)+'%';progressText.textContent=`Capítulo ${current+1} de ${screens.length}`}
function go(i){screens[current].classList.remove('active');current=Math.max(0,Math.min(i,screens.length-1));screens[current].classList.add('active');updateProgress();window.scrollTo(0,0)}
document.querySelectorAll('.next').forEach(btn=>btn.addEventListener('click',()=>go(current+1)));
window.addEventListener('load',()=>setTimeout(()=>{document.getElementById('loader').classList.add('hidden');document.getElementById('app').classList.remove('hidden');updateProgress()},2100));

const bodyTexts={
  'Cabeça':'Sua cabeça pode ficar cheia às vezes, mas isso não diminui a sua luz. Um pensamento pesado não define quem você é.',
  'Peito':'Se o peito apertar, respira. Você não precisa entender tudo agora. Só precisa lembrar que é amada.',
  'Ombros':'Você carrega muita coisa, Gaby. Mas nem tudo precisa ficar nos seus ombros. Eu quero aliviar um pouco desse peso com carinho.',
  'Mãos':'Suas mãos fazem muito, seguram muito, tentam muito. Elas também merecem descanso e cuidado.',
  'Pés':'Seus passos importam, até os pequenos. Você continua caminhando, e isso já mostra a força linda que existe em você.'
};
const bodySeen=new Set();
document.querySelectorAll('[data-body]').forEach(btn=>btn.onclick=()=>{const key=btn.dataset.body;bodySeen.add(key);btn.classList.add('done');document.getElementById('bodyMessage').textContent=bodyTexts[key];if(bodySeen.size===5){document.getElementById('bodyNext').classList.remove('locked');showToast('Conquista desbloqueada: Você foi ouvida 🤍')}});

const cardTexts={
  'Cansaço':'Você não é fraca por estar cansada. Você é humana por precisar respirar.',
  'Ansiedade':'A ansiedade pode fazer barulho, mas ela não manda no seu valor.',
  'Estresse':'Mesmo quando o estresse aparece, o seu coração continua merecendo calma.',
  'Dúvidas':'Nem toda dúvida precisa ser resolvida hoje. Algumas respostas chegam com o tempo.',
  'Medo':'Ter medo não apaga sua coragem. Às vezes a coragem é continuar mesmo tremendo.',
  'Exaustão':'Quando tudo pesar, lembre: descansar também é uma forma de vencer.'
};
document.querySelectorAll('.reveal-cards button').forEach(btn=>btn.onclick=()=>{document.getElementById('cardMessage').textContent=cardTexts[btn.textContent];btn.classList.add('done')});

const days=[['Segunda','Respirar fundo','Você começou. Começar já é uma vitória.'],['Terça','Aceitar apoio','Você não precisa dar conta de tudo sozinha.'],['Quarta','Pausar sem culpa','Até quem é forte precisa descansar.'],['Quinta','Continuar devagar','Devagar também é caminho.'],['Sexta','Se escolher','Você merece ser prioridade para você também.'],['Sábado','Soltar o peso','Você atravessou mais uma semana. Tenho orgulho de você.']];
let dayIndex=0;
function renderDay(){const box=document.getElementById('weekGame');if(dayIndex>=days.length){box.innerHTML='<h3>🏅 Semana atravessada</h3><p>Você conseguiu mais uma vez. Não porque foi fácil, mas porque existe uma força linda em você.</p>';document.getElementById('gameNext').classList.remove('locked');return}const d=days[dayIndex];box.innerHTML=`<h3>${d[0]}</h3><p>Hoje a missão é escolher uma forma de cuidar de si.</p><div class="choices"><button>${d[1]}</button><button>Conversar com Rafihx</button><button>Seguir com calma</button></div>`;box.querySelectorAll('button').forEach(b=>b.onclick=()=>{showToast(d[2]);dayIndex++;renderDay()})}
renderDay();

function buildButtons(id,items,msgId,nextId,doneText){const area=document.getElementById(id),seen=new Set();items.forEach((it,idx)=>{const b=document.createElement('button');b.textContent=it[0];b.onclick=()=>{seen.add(idx);b.classList.add('done');document.getElementById(msgId).textContent=it[1];if(seen.size===items.length){document.getElementById(nextId).classList.remove('locked');showToast(doneText)}};area.appendChild(b)})}
buildButtons('garden',[['🌱 Coragem','Sua coragem aparece até quando você acha que não tem nenhuma.'],['🌱 Carinho','Seu carinho torna muita coisa mais bonita.'],['🌱 Força','A sua força não precisa ser barulhenta para ser gigante.'],['🌱 Paz','Você merece paz até nos dias confusos.'],['🌱 Sorriso','Seu sorriso consegue iluminar até meus dias distantes.'],['🌱 Futuro','Eu ainda quero viver muitos capítulos bonitos com você.']], 'gardenMessage','gardenNext','O jardim floresceu 🌸');
buildButtons('chests',[['🎁 Elogio','Você é uma mulher incrível, mesmo quando esquece disso.'],['🎁 Promessa','Prometo tentar ser abrigo, não peso.'],['🎁 Sonho','Meu sonho é ver você feliz, leve e segura.'],['🎁 Declaração','Eu escolho você nos dias fáceis e nos difíceis.'],['🎁 Segredo','O maior presente nunca coube em um baú: é você.']], 'chestMessage','chestNext','Todos os baús foram abertos 🤍');
buildButtons('puzzle',[['Peça 1','Você não precisa estar inteira para merecer amor.'],['Peça 2','Cada parte sua tem valor.'],['Peça 3','Dias difíceis não apagam sua beleza.'],['Peça 4','Seu coração merece calma.'],['Peça 5','Você é meu carinho favorito.'],['Peça 6','O coração voltou a bater com paz.']], 'puzzleMessage','puzzleNext','Coração reconstruído 🧩');
buildButtons('sky',[['⭐','Você merece descansar.'],['⭐','Você merece ser ouvida.'],['⭐','Você merece carinho.'],['⭐','Você merece paz.'],['⭐','Você nunca estará sozinha.'],['⭐','GABY: uma constelação inteira de força e delicadeza.']], 'skyMessage','skyNext','As estrelas formaram esperança ✨');
buildButtons('tree',[['🍃 Forte','Forte até quando se sente frágil.'],['🍃 Inteligente','Sua mente é linda, mesmo cansada.'],['🍃 Determinada','Você segue, mesmo quando é difícil.'],['🍃 Especial','Você é rara de um jeito só seu.'],['🍃 Amorosa','Seu jeito de amar importa muito.'],['🍃 Incrível','Eu tenho muito orgulho de você.']], 'treeMessage','treeNext','Árvore completa 🌳');

document.getElementById('promiseBtn').onclick=()=>document.getElementById('promiseText').classList.remove('hidden');
document.getElementById('restart').onclick=()=>go(0);
