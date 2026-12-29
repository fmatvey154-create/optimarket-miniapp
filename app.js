const $=s=>document.querySelector(s);
const chats=[
{id:"alex",name:"Александра",initial:"А",tone:"",kind:"personal",status:"в сети",time:"12:42",preview:"Увидимся сегодня? 💚",unread:2,messages:[{from:"theirs",text:"Привет! Как тебе новый MADON?",time:"12:35"},{from:"mine",text:"Очень нравится! Уже тестирую интерфейс 😄",time:"12:38"},{from:"theirs",text:"Увидимся сегодня? 💚",time:"12:42"}]},
{id:"design",name:"MADON Design",initial:"M",tone:"purple",kind:"groups",status:"12 участников",time:"12:18",preview:"Илья: отправил новый макет",unread:4,messages:[{from:"theirs",text:"Добро пожаловать в рабочую группу MADON Design!",time:"11:50"},{from:"theirs",text:"Илья: отправил новый макет",time:"12:18"}]},
{id:"news",name:"MADON Новости",initial:"M",tone:"green",kind:"channels",status:"Канал · 128 подписчиков",time:"Вчера",preview:"Скоро расскажем о новых функциях",unread:0,messages:[{from:"theirs",text:"Это официальный канал MADON. Здесь будут новости и обновления проекта.",time:"Вчера"}]},
{id:"ilya",name:"Илья",initial:"И",tone:"orange",kind:"personal",status:"был(а) недавно",time:"Вчера",preview:"Спасибо, получил!",unread:0,messages:[{from:"mine",text:"Отправил тебе файлы.",time:"Вчера"},{from:"theirs",text:"Спасибо, получил!",time:"Вчера"}]},
{id:"family",name:"Семья",initial:"С",tone:"pink",kind:"groups",status:"8 участников",time:"Пн",preview:"Мама: Хорошего дня ❤️",unread:0,messages:[{from:"theirs",text:"Мама: Хорошего дня ❤️",time:"Пн"}]}
];
let activeId=null,activeTab="all";
const list=$("#chatList"), app=$("#app");
function renderList(){const q=$("#searchInput").value.trim().toLowerCase();const filtered=chats.filter(c=>(activeTab==="all"||c.kind===activeTab)&&(c.name.toLowerCase().includes(q)||c.preview.toLowerCase().includes(q)));list.innerHTML=filtered.map(c=>'<button class="chat-item '+(c.id===activeId?'active':'')+'" data-id="'+c.id+'"><span class="avatar '+c.tone+'">'+c.initial+'</span><span class="chat-meta"><span class="chat-topline"><span class="chat-name">'+escapeHtml(c.name)+'</span><span class="chat-time">'+c.time+'</span></span><span class="chat-preview"><span>'+escapeHtml(c.preview)+'</span>'+(c.unread?'<span class="unread">'+c.unread+'</span>':'')+'</span></span></button>').join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openChat(id){const c=chats.find(x=>x.id===id);if(!c)return;activeId=id;c.unread=0;$("#emptyState").hidden=true;$("#chatView").hidden=false;$("#headerAvatar").textContent=c.initial;$("#headerAvatar").className="avatar header-avatar "+c.tone;$("#chatTitle").textContent=c.name;$("#chatStatus").textContent=c.status;renderMessages();renderList();app.classList.add("chat-open");}
function renderMessages(){const c=chats.find(x=>x.id===activeId);if(!c)return;$("#messages").innerHTML='<div class="day-label">Сегодня</div>'+c.messages.map(m=>'<div class="message '+(m.from==="mine"?"mine":"theirs")+'">'+escapeHtml(m.text)+'<span class="message-time">'+m.time+'</span></div>').join("");$("#messages").scrollTop=$("#messages").scrollHeight;}
function toast(text){const t=$("#toast");t.textContent=text;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2200);}
function sendMessage(text){const c=chats.find(x=>x.id===activeId);if(!c||!text.trim())return;const now=new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});c.messages.push({from:"mine",text:text.trim(),time:now});c.preview=text.trim();c.time=now;renderMessages();renderList();}
list.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openChat(b.dataset.id);});
$("#searchInput").addEventListener("input",renderList);
document.querySelectorAll(".side-tab").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;document.querySelectorAll(".side-tab").forEach(x=>x.classList.toggle("active",x===b));$("#listHeading").textContent=({all:"Сообщения",personal:"Личные чаты",groups:"Группы",channels:"Каналы"})[activeTab];renderList();}));
$("#messageForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#messageInput");sendMessage(input.value);input.value="";input.focus();});
$("#backBtn").addEventListener("click",()=>app.classList.remove("chat-open"));
function newChat(){const name=prompt("Имя нового собеседника");if(!name||!name.trim())return;const id="new-"+Date.now();chats.unshift({id,name:name.trim(),initial:name.trim()[0].toUpperCase(),tone:"blue",kind:"personal",status:"новый чат",time:"сейчас",preview:"Начните общение",unread:0,messages:[]});activeTab="all";document.querySelectorAll(".side-tab").forEach(x=>x.classList.toggle("active",x.dataset.tab==="all"));renderList();openChat(id);}
$("#newChatBtn").addEventListener("click",newChat);$("#startChatBtn").addEventListener("click",newChat);
$("#attachBtn").addEventListener("click",()=>$("#fileInput").click());
$("#fileInput").addEventListener("change",e=>{const f=e.target.files[0];if(f){toast("Файл выбран: "+f.name+" · отправка появится позже");e.target.value="";}});
$("#profileBtn").addEventListener("click",()=>toast("Профиль и настройки добавим следующим этапом"));
renderList();
