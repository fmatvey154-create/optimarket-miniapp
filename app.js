const $ = (selector, root=document) => root.querySelector(selector);
const messenger = $("#messenger");
const chatList = $("#chatList");
const messagesArea = $("#messagesArea");
const messagesInner = $("#messagesInner");
const chatView = $("#chatView");
const emptyState = $("#emptyState");
const toast = $("#toast");

const chats = [
  {id:"alex",name:"Александр",username:"@alexander",avatar:"A",color:"#e5efff",ink:"#5275b7",online:true,preview:"Кстати, ты видел новый дизайн?",time:"14:32",unread:2,type:"private",messages:[{text:"Привет! Как тебе новая версия?",time:"14:20",out:false},{text:"Выглядит интересно, особенно интерфейс.",time:"14:24",out:true},{text:"Кстати, ты видел новый дизайн?",time:"14:32",out:false}]},
  {id:"design",name:"MADON / Дизайн",username:"Группа · 8 участников",avatar:"M",color:"#edf8e5",ink:"#6cae49",preview:"Randy: Надо обсудить главный экран",time:"13:58",unread:4,type:"group",messages:[{text:"Добро пожаловать в рабочую группу MADON.",time:"13:40",out:false},{text:"Здесь будем собирать идеи и обсуждать интерфейс.",time:"13:45",out:false},{text:"Надо обсудить главный экран",time:"13:58",out:true}]},
  {id:"maria",name:"Мария",username:"@maria",avatar:"М",color:"#f8e9ef",ink:"#b66b88",preview:"Отправила тебе фотографии",time:"Вчера",unread:0,type:"private",messages:[{text:"Привет! Отправила тебе фотографии.",time:"18:05",out:false},{text:"Спасибо, сейчас посмотрю!",time:"18:12",out:true}]},
  {id:"updates",name:"MADON Updates",username:"Канал · 1 204 подписчика",avatar:"✦",color:"#f1edff",ink:"#8873c6",preview:"Небольшое обновление уже скоро…",time:"Пн",unread:0,type:"channel",messages:[{text:"Добро пожаловать в MADON Updates! Здесь будут новости и обновления проекта.",time:"12:00",out:false}]},
  {id:"max",name:"Максим",username:"@maxim",avatar:"М",color:"#fff0df",ink:"#ba8750",preview:"Окей, договорились 👍",time:"Вс",unread:0,type:"private",messages:[{text:"Можем созвониться вечером?",time:"16:10",out:false},{text:"Окей, договорились 👍",time:"16:14",out:true}]},
  {id:"ideas",name:"Идеи и заметки",username:"Личный чат",avatar:"✎",color:"#e5f4f0",ink:"#549d89",preview:"Не забыть: экран настроек",time:"Сб",unread:0,type:"private",messages:[{text:"Не забыть: экран настроек",time:"11:06",out:true}]}
];

let activeChatId=null,searchQuery="",editMode=false,view="chats",showingArchive=false;
let toastTimer=null;
const archivedIds=new Set();
const calls=[{name:"Александр",when:"Сегодня, 14:32",type:"Исходящий"},{name:"Мария",when:"Вчера, 18:05",type:"Входящий"}];
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1900);}
function avatarMarkup(chat){return '<span class="avatar '+(["group","channel"].includes(chat.type)?"group":"")+'" style="--avatar-bg:'+chat.color+';--avatar-color:'+chat.ink+'">'+escapeHtml(chat.avatar)+'</span>';}
function selectedIds(){return [...chatList.querySelectorAll(".chat-item.selected")].map(x=>x.dataset.chatId);}
function updateArchiveCount(){const count=chats.filter(c=>archivedIds.has(c.id)).length;$("#archiveCount").textContent=count?String(count):"";}
function renderChats(){
 const filtered=chats.filter(chat=>{
  if(archivedIds.has(chat.id)!==showingArchive)return false;
  return (chat.name+" "+chat.username+" "+chat.preview).toLowerCase().includes(searchQuery);
 });
 chatList.innerHTML=filtered.length?filtered.map(chat=>'<button class="chat-item '+(chat.id===activeChatId?"active ":"")+'" data-chat-id="'+chat.id+'">'+avatarMarkup(chat)+'<span class="chat-copy"><span class="chat-topline"><span class="chat-name">'+escapeHtml(chat.name)+'</span><span class="chat-time">'+escapeHtml(chat.time)+'</span></span><span class="chat-bottomline"><span class="chat-preview">'+escapeHtml(chat.preview)+'</span>'+(chat.unread?'<span class="unread-count">'+chat.unread+'</span>':"")+'</span></span></button>').join(""):'<div class="no-results">'+(showingArchive?"Архив пуст":"Ничего не найдено")+'</div>';
 updateArchiveCount();
}
function renderHeader(chat){const status=chat.online?"в сети":["group","channel"].includes(chat.type)?chat.username:"был(а) недавно";$("#conversationPerson").innerHTML=avatarMarkup(chat)+'<span class="person-copy"><strong>'+escapeHtml(chat.name)+'</strong><small>'+escapeHtml(status)+'</small></span>';}
function renderMessages(chat,query=""){
 const messages=chat.messages.filter(m=>!query||m.text.toLowerCase().includes(query.toLowerCase()));
 messagesInner.innerHTML='<div class="day-divider">Сегодня</div>'+messages.map(m=>'<div class="message-row '+(m.out?"outgoing":"")+'"><div class="message-bubble">'+escapeHtml(m.text)+(m.fileName?'<div class="file-chip">📎 '+escapeHtml(m.fileName)+'</div>':"")+'<div class="message-meta">'+escapeHtml(m.time)+' '+(m.out?'<span class="message-check">✓✓</span>':"")+'</div></div></div>').join("")+(messages.length?"":'<div class="section-empty">Сообщения не найдены</div>');
 messagesArea.scrollTop=messagesArea.scrollHeight;
}
function openChat(id){const chat=chats.find(c=>c.id===id);if(!chat)return;activeChatId=id;chat.unread=0;showingArchive=false;renderChats();renderHeader(chat);renderMessages(chat);emptyState.hidden=true;chatView.hidden=false;messenger.classList.add("chat-open");view="chats";}
function backToList(){messenger.classList.remove("chat-open");}
function setSection(tab){
 view=tab;messenger.classList.remove("chat-open");chatView.hidden=true;emptyState.hidden=true;
 document.querySelectorAll(".bottom-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 const old=document.querySelector(".section-view");if(old)old.remove();
 const section=document.createElement("section");section.className="section-view";section.id="sectionView";
 if(tab==="chats"){view="chats";emptyState.hidden=false;return;}
 if(tab==="contacts"){
  section.innerHTML='<div class="section-title">Контакты</div>'+chats.filter(c=>c.type==="private"&&!archivedIds.has(c.id)).map(c=>'<button class="section-person" data-contact="'+c.id+'">'+avatarMarkup(c)+'<span class="person-details"><strong>'+escapeHtml(c.name)+'</strong><small>'+escapeHtml(c.username)+'</small></span></button>').join("")+'<div class="section-empty">Контакты из демо-списка MADON</div>';
  section.addEventListener("click",e=>{const b=e.target.closest("[data-contact]");if(b){section.remove();openChat(b.dataset.contact);}});
 }else if(tab==="calls"){
  section.innerHTML='<div class="section-title">Звонки</div>'+calls.map(c=>'<div class="call-row"><span class="avatar" style="--avatar-bg:#eaf4fd;--avatar-color:#3390ec">'+escapeHtml(c.name[0])+'</span><span class="call-details"><strong>'+escapeHtml(c.name)+'</strong><small>'+escapeHtml(c.type)+' · '+escapeHtml(c.when)+'</small></span><span class="call-action">☎</span></div>').join("")+'<div class="section-empty">История звонков демонстрационная. Реальные аудио- и видеозвонки пока не подключены.</div>';
 }else{
  section.innerHTML='<div class="section-title">Настройки</div><button class="section-person" id="settingsProfile">'+avatarMarkup({avatar:"R",color:"#eaf4fd",ink:"#3390ec",type:"private"})+'<span class="person-details"><strong>Randy</strong><small>@randy · Мой профиль</small></span><span class="call-action">›</span></button>'+["Уведомления и звуки","Конфиденциальность","Данные и память","Оформление","Язык"].map(x=>'<button class="section-person setting-row"><span class="avatar" style="--avatar-bg:#f1f1f3;--avatar-color:#3390ec">⚙</span><span class="person-details"><strong>'+x+'</strong></span><span class="call-action">›</span></button>').join("")+'<div class="section-empty">Настройки аккаунта и синхронизация будут подключены позже.</div>';
  section.querySelector("#settingsProfile").addEventListener("click",()=>$("#profileModal").showModal());
  section.querySelectorAll(".setting-row").forEach(b=>b.addEventListener("click",()=>showToast("Этот раздел пока только в интерфейсе")));
 }
 messenger.append(section);
}
chatList.addEventListener("click",e=>{const b=e.target.closest("[data-chat-id]");if(!b)return;if(editMode){b.classList.toggle("selected");updateSelectionToolbar();return;}openChat(b.dataset.chatId);});
function updateSelectionToolbar(){
 let bar=document.querySelector(".selection-toolbar");if(!editMode){bar?.remove();return;}
 if(!bar){bar=document.createElement("div");bar.className="selection-toolbar";chatList.before(bar);}
 const count=selectedIds().length;bar.innerHTML='<button id="archiveSelected">В архив ('+count+')</button><button class="danger" id="deleteSelected">Удалить ('+count+')</button>';
 bar.querySelector("#archiveSelected").addEventListener("click",()=>{const ids=selectedIds();if(!ids.length){showToast("Сначала выберите чаты");return;}ids.forEach(id=>archivedIds.add(id));finishEditing();renderChats();showToast("Чаты перемещены в архив");});
 bar.querySelector("#deleteSelected").addEventListener("click",()=>{const ids=selectedIds();if(!ids.length){showToast("Сначала выберите чаты");return;}if(!confirm("Удалить выбранные чаты из этого демо?"))return;for(let i=chats.length-1;i>=0;i--)if(ids.includes(chats[i].id))chats.splice(i,1);finishEditing();renderChats();showToast("Чаты удалены");});
}
function finishEditing(){editMode=false;$("#editChatsButton").textContent="Изменить";chatList.classList.remove("editing");document.querySelector(".selection-toolbar")?.remove();renderChats();}
$("#searchInput").addEventListener("input",e=>{searchQuery=e.target.value.trim().toLowerCase();renderChats();});
$("#backButton").addEventListener("click",backToList);
$("#composer").addEventListener("submit",e=>{e.preventDefault();const input=$("#messageInput"),text=input.value.trim();if(!text||!activeChatId)return;const chat=chats.find(c=>c.id===activeChatId);const time=new Intl.DateTimeFormat("ru-RU",{hour:"2-digit",minute:"2-digit"}).format(new Date());chat.messages.push({text,time,out:true});chat.preview=text;chat.time="Сейчас";const i=chats.indexOf(chat);if(i>0){chats.splice(i,1);chats.unshift(chat);}input.value="";renderMessages(chat);renderChats();});
$("#newChatButton").addEventListener("click",()=>{$("#newChatModal").showModal();$("#newChatSearch").value="";renderSuggestions("");setTimeout(()=>$("#newChatSearch").focus(),50);});
$("#newChatSearch").addEventListener("input",e=>renderSuggestions(e.target.value.trim().toLowerCase()));
function renderSuggestions(q){const matches=chats.filter(c=>c.type==="private"&&(c.name+" "+c.username).toLowerCase().includes(q));$("#newChatSuggestions").innerHTML=matches.map(c=>'<button class="suggestion" type="button" data-suggestion="'+c.id+'">'+avatarMarkup(c)+'<span><strong>'+escapeHtml(c.name)+'</strong><small>'+escapeHtml(c.username)+'</small></span></button>').join("")||'<p class="suggestion-empty">Пользователи не найдены</p>';}
$("#newChatSuggestions").addEventListener("click",e=>{const b=e.target.closest("[data-suggestion]");if(b){$("#newChatModal").close();openChat(b.dataset.suggestion);}});
$("#profileButton").addEventListener("click",()=>setSection("settings"));
$("#editChatsButton").addEventListener("click",()=>{if(editMode){finishEditing();return;}editMode=true;$("#editChatsButton").textContent="Готово";chatList.classList.add("editing");updateSelectionToolbar();});
$("#archiveButton").addEventListener("click",()=>{showingArchive=!showingArchive;editMode=false;$("#editChatsButton").textContent="Изменить";chatList.classList.remove("editing");document.querySelector(".selection-toolbar")?.remove();$("#archiveButton span:nth-child(2)").textContent=showingArchive?"Назад к чатам":"Архив";renderChats();});
document.querySelectorAll(".bottom-tab").forEach(b=>b.addEventListener("click",()=>setSection(b.dataset.tab)));
$("#searchInChatButton").addEventListener("click",()=>{const q=prompt("Найти сообщение в этой переписке:");if(q===null)return;const chat=chats.find(c=>c.id===activeChatId);if(chat)renderMessages(chat,q.trim());});
$("#chatInfoButton").addEventListener("click",()=>{const chat=chats.find(c=>c.id===activeChatId);if(!chat)return;alert(chat.name+"\n"+chat.username+"\n\nСообщений: "+chat.messages.length+"\n\nДемо-профиль MADON");});
$("#attachButton").addEventListener("click",()=>$("#fileInput").click());
$("#fileInput").addEventListener("change",e=>{const file=e.target.files?.[0];if(!file)return;const input=$("#messageInput");input.value=(input.value?input.value+" ":"")+"📎 "+file.name;input.focus();showToast("Файл добавлен к тексту сообщения (локальное демо)");e.target.value="";});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}if(e.key==="Escape"&&messenger.classList.contains("chat-open")&&innerWidth<=760&&!document.querySelector("dialog[open]"))backToList();});
renderChats();
