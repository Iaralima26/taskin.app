// Navegação entre telas + helpers
document.addEventListener('click', e=>{
  const t = e.target.closest('[data-target]');
  if(t){
    e.preventDefault();
    const target = t.dataset.target;
    showScreen(target);
    highlightTab(target);
  }
});

// Mostra tela por id
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const el = document.getElementById(id);
  if(el) el.classList.add('active');
  // garantir scrollTop reset
  if(el) el.scrollTop = 0;
}
function highlightTab(id){
  document.querySelectorAll('.bottom-bar .tab').forEach(b=>b.classList.remove('active'));
  const tab = Array.from(document.querySelectorAll('.bottom-bar .tab')).find(x=>x.dataset.target===id);
  if(tab) tab.classList.add('active');
}

// inicial
showScreen('tela-login');

// dados simulados
const CATEGORIES = [
  {id:'c1',name:'Reformas',img:'assets/images/tela04.png'},
  {id:'c2',name:'Limpeza',img:'assets/images/tela05.png'},
  {id:'c3',name:'Beleza',img:'assets/images/tela06.png'},
  {id:'c4',name:'Serviços',img:'assets/images/tela07.png'},
];
const PROFESSIONALS = [
  {id:'p1',name:'Thiago Almeida',desc:'Eletricista com 10 anos de experiência',avatar:'assets/images/tela03.png'},
  {id:'p2',name:'João Souza',desc:'Encanador experiente',avatar:'assets/images/tela08.png'},
];

// elementos
const catRow = document.getElementById('cat-row');
const proList = document.getElementById('pro-list');
const categoriesGrid = document.getElementById('categories-grid');

function renderCategories(){
  catRow.innerHTML='';
  categoriesGrid.innerHTML='';
  CATEGORIES.forEach(c=>{
    // horizontal
    const cc = document.createElement('div');
    cc.className='cat-card';
    cc.innerHTML = `<img src="${c.img}" alt="${c.name}"><h4>${c.name}</h4>`;
    cc.addEventListener('click', ()=> showScreen('tela-categorias'));
    catRow.appendChild(cc);
    // grid
    const li = document.createElement('div');
    li.className='card';
    li.innerHTML = `<img src="${c.img}" style="width:100%;height:110px;object-fit:cover;border-radius:10px"><h4>${c.name}</h4>`;
    categoriesGrid.appendChild(li);
  });
}

function renderProfessionals(){
  proList.innerHTML='';
  PROFESSIONALS.forEach(p=>{
    const div = document.createElement('div');
    div.className='pro-item';
    div.innerHTML = `
      <img src="${p.avatar}" class="avatar" alt="${p.name}">
      <div class="info">
        <strong>${p.name}</strong>
        <p class="muted">${p.desc}</p>
      </div>
      <div style="margin-left:auto">
        <button class="btn btn-outline btn-view-pro" data-id="${p.id}"><span class="material-icons">visibility</span> Ver</button>
      </div>`;
    proList.appendChild(div);
  });
}
renderCategories();
renderProfessionals();

// abrir profissional (event delegation)
document.addEventListener('click', e=>{
  if(e.target.closest('.btn-view-pro')){
    const id = e.target.closest('.btn-view-pro').dataset.id;
    openProfessional(id);
  }
});

function openProfessional(id){
  const p = PROFESSIONALS.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('pro-avatar').src = p.avatar;
  document.getElementById('pro-name').innerText = p.name;
  document.getElementById('pro-desc').innerText = p.desc;
  sessionStorage.setItem('currentPro', id);
  showScreen('tela-profissional');
}

/* ---------- LOGIN / CADASTRO (validações simples) ---------- */
const elLoginEmail = document.getElementById('login-email');
const elLoginPass = document.getElementById('login-password');
const elCadName = document.getElementById('cad-name');
const elCadEmail = document.getElementById('cad-email');
const elCadPass = document.getElementById('cad-password');

function validEmail(e){ return /\S+@\S+\.\S+/.test(e); }

document.getElementById('btn-login').addEventListener('click', ()=>{
  const email = elLoginEmail.value.trim();
  const pass = elLoginPass.value.trim();
  if(!email || !validEmail(email)){ alert('Informe um e-mail válido'); elLoginEmail.focus(); return; }
  if(!pass){ alert('Informe sua senha'); elLoginPass.focus(); return; }
  // simulação de login
  localStorage.setItem('userEmail', email);
  localStorage.setItem('userName', localStorage.getItem('userName') || 'Usuário');
  document.getElementById('profile-email').value = email;
  document.getElementById('profile-name').value = localStorage.getItem('userName') || '';
  showScreen('tela-principal');
});

document.getElementById('btn-cad').addEventListener('click', ()=>{
  const email = elCadEmail.value.trim();
  const name = elCadName.value.trim();
  const pass = elCadPass.value.trim();
  if(!name){ alert('Preencha seu nome'); elCadName.focus(); return; }
  if(!email || !validEmail(email)){ alert('Informe um e-mail válido'); elCadEmail.focus(); return; }
  if(!pass || pass.length < 6){ alert('Senha deve ter no mínimo 6 caracteres'); elCadPass.focus(); return; }
  // salvar simulado
  localStorage.setItem('userEmail', email);
  localStorage.setItem('userName', name);
  document.getElementById('profile-email').value = email;
  document.getElementById('profile-name').value = name;
  showScreen('tela-principal');
});

// toggle password (login & cadastro)
document.getElementById('toggle-login-pass').addEventListener('click', ()=>{
  togglePasswordField(elLoginPass, document.getElementById('toggle-login-pass'));
});
document.getElementById('toggle-cad-pass').addEventListener('click', ()=>{
  togglePasswordField(elCadPass, document.getElementById('toggle-cad-pass'));
});
function togglePasswordField(input, btn){
  if(input.type === 'password'){ input.type = 'text'; btn.querySelector('.material-icons').innerText = 'visibility_off'; }
  else { input.type = 'password'; btn.querySelector('.material-icons').innerText = 'visibility'; }
}

/* salvar perfil */
document.getElementById('save-profile').addEventListener('click', ()=>{
  localStorage.setItem('userName', document.getElementById('profile-name').value || '');
  localStorage.setItem('userPhone', document.getElementById('profile-phone').value || '');
  alert('Perfil salvo');
});

/* pagamento (simulado) */
document.getElementById('payment-form').addEventListener('submit', e=>{
  e.preventDefault();
  alert('Pagamento simulado efetuado');
  showScreen('tela-principal');
});

/* contratar / contatar */
document.getElementById('btn-contact').addEventListener('click', ()=> showScreen('tela-contato'));
document.getElementById('btn-hire').addEventListener('click', ()=>{
  const current = sessionStorage.getItem('currentPro') || PROFESSIONALS[0].id;
  const hires = JSON.parse(localStorage.getItem('hires') || '[]');
  hires.push({proId:current,when:Date.now(),client:localStorage.getItem('userEmail') || 'anon'});
  localStorage.setItem('hires', JSON.stringify(hires));
  alert('Profissional contratado (simulado)');
});

/* enviar proposta -> salva e abre chat */
document.getElementById('send-hire').addEventListener('click', ()=>{
  const txt = document.getElementById('hire-message').value.trim();
  if(!txt){ alert('Escreva uma mensagem'); return; }
  const proId = sessionStorage.getItem('currentPro') || PROFESSIONALS[0].id;
  const chats = JSON.parse(localStorage.getItem('chats') || '{}');
  if(!chats[proId]) chats[proId] = [];
  chats[proId].push({from:'cliente',text:txt,at:Date.now()});
  localStorage.setItem('chats', JSON.stringify(chats));
  document.getElementById('hire-message').value = '';
  showScreen('tela-chat');
  populateChat();
  // resposta automática curta
  setTimeout(()=>simulateProReply(proId), 900);
});

/* ---------- CHAT (com resposta automática simples) ---------- */
const chatMessages = document.getElementById('chat-messages');
const chatText = document.getElementById('chat-text');
const chatSend = document.getElementById('chat-send');

chatSend.addEventListener('click', sendChatMessage);
chatText.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') sendChatMessage(); });

function sendChatMessage(){
  const txt = chatText.value.trim();
  if(!txt) return;
  const proId = sessionStorage.getItem('currentPro') || PROFESSIONALS[0].id;
  const chats = JSON.parse(localStorage.getItem('chats') || '{}');
  if(!chats[proId]) chats[proId] = [];
  chats[proId].push({from:'cliente',text:txt,at:Date.now()});
  localStorage.setItem('chats', JSON.stringify(chats));
  chatText.value = '';
  populateChat();
  // responde automaticamente (simulação)
  setTimeout(()=>simulateProReply(proId), 900 + Math.random()*700);
}

function populateChat(){
  const proId = sessionStorage.getItem('currentPro') || PROFESSIONALS[0].id;
  const chats = JSON.parse(localStorage.getItem('chats') || '{}');
  const msgs = chats[proId] || [];
  chatMessages.innerHTML = '';
  msgs.forEach(m=>{
    const li = document.createElement('li');
    li.className = m.from === 'cliente' ? 'me' : 'them';
    // timestamp opcional
    const txt = document.createElement('div');
    txt.innerText = m.text;
    li.appendChild(txt);
    chatMessages.appendChild(li);
  });
  // rolar pro fim
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// respostas automáticas do profissional (simulação)
const PRO_AUTO_REPLIES = [
  "Obrigado! Recebi sua mensagem, vou verificar e retorno em instantes.",
  "Perfeito — posso atender amanhã pela manhã. Funciona pra você?",
  "Posso fazer esse serviço por R$120,00. Inclui garantia de 30 dias.",
  "Recebi sua proposta, vou preparar um orçamento detalhado.",
  "Certo! Agendei em nosso calendário, entrarei em contato por telefone."
];

function simulateProReply(proId){
  // decide aleatoriamente se responde
  if(Math.random() < 0.7){
    const reply = PRO_AUTO_REPLIES[Math.floor(Math.random()*PRO_AUTO_REPLIES.length)];
    const chats = JSON.parse(localStorage.getItem('chats') || '{}');
    if(!chats[proId]) chats[proId] = [];
    chats[proId].push({from:'pro',text:reply,at:Date.now()});
    localStorage.setItem('chats', JSON.stringify(chats));
    // se o usuário estiver na tela de chat com o mesmo pro, atualiza UI
    if(document.querySelector('#tela-chat').classList.contains('active')) populateChat();
    // opcional: notificação simples via alert (pode ser substituído por toast)
    // alert('Nova mensagem do profissional');
  }
}

/* carregar perfil salvo no load */
window.addEventListener('load', ()=>{
  const email = localStorage.getItem('userEmail');
  if(email) document.getElementById('profile-email').value = email;
  const name = localStorage.getItem('userName');
  if(name) document.getElementById('profile-name').value = name;
  // popular chat se algo existir
  populateChat();
});