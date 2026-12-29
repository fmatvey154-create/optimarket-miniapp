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
let activeChatId = null;
let activeFilter = "all";
let searchQuery = "";
let editMode = false;

function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2100);}
function avatarMarkup(chat){return `<span class="avatar ${chat.type==="group"||chat.type==="channel"?"group":""}" style="--avatar-bg:${chat.color};--avatar-color:${chat.ink}">${escapeHtml(chat.avatar)}</span>`;}
function renderChats(){
  const filtered=chats.filter(chat=>{
    const matchesText=(chat.name+" "+chat.username+" "+chat.preview).toLowerCase().includes(searchQuery);
    const matchesFilter=!chat.archived;
    return matchesText&&matchesFilter;
  });
  chatList.innerHTML=filtered.length?filtered.map(chat=>`
    <button class="chat-item ${chat.id===activeChatId?"active":""}" data-chat-id="${chat.id}">
      ${avatarMarkup(chat)}
      <span class="chat-copy">
        <span class="chat-topline"><span class="chat-name">${escapeHtml(chat.name)}</span><span class="chat-time">${escapeHtml(chat.time)}</span></span>
        <span class="chat-bottomline"><span class="chat-preview">${escapeHtml(chat.preview)}</span>${chat.unread?'<span class="unread-count">'+chat.unread+'</span>':""}</span>
      </span>
    </button>`).join(""):'<div class="no-results">Ничего не найдено</div>';
}
function renderHeader(chat){
  const status=chat.online?"в сети":chat.type==="group"||chat.type==="channel"?chat.username:"был(а) недавно";
  $("#conversationPerson").innerHTML=`${avatarMarkup(chat)}<span class="person-copy"><strong>${escapeHtml(chat.name)}</strong><small>${escapeHtml(status)}</small></span>`;
}
function renderMessages(chat){
  messagesInner.innerHTML='<div class="day-divider">Сегодня</div>'+chat.messages.map(message=>`
    <div class="message-row ${message.out?"outgoing":""}">
      <div class="message-bubble">${escapeHtml(message.text)}<div class="message-meta">${escapeHtml(message.time)} ${message.out?'<span class="message-check">✓✓</span>':""}</div></div>
    </div>`).join("");
  messagesArea.scrollTop=messagesArea.scrollHeight;
}
function openChat(id){
  const chat=chats.find(item=>item.id===id);if(!chat)return;
  activeChatId=id;chat.unread=0;renderChats();renderHeader(chat);renderMessages(chat);
  emptyState.hidden=true;chatView.hidden=false;messenger.classList.add("chat-open");
  $("#messageInput").focus({preventScroll:true});
}
function updatePreview(chat,text){
  chat.preview=text;chat.time="Сейчас";const index=chats.indexOf(chat);if(index>0){chats.splice(index,1);chats.unshift(chat);}
}
chatList.addEventListener("click",event=>{const button=event.target.closest("[data-chat-id]");if(!button)return;if(editMode){button.classList.toggle("selected");return;}openChat(button.dataset.chatId);});
$("#searchInput").addEventListener("input",event=>{searchQuery=event.target.value.trim().toLowerCase();renderChats();});
document.querySelectorAll(".filter-chip").forEach(button=>button.addEventListener("click",()=>{
  activeFilter=button.dataset.filter;document.querySelectorAll(".filter-chip").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-selected",String(active));});renderChats();
}));
$("#backButton").addEventListener("click",()=>messenger.classList.remove("chat-open"));
$("#composer").addEventListener("submit",event=>{
  event.preventDefault();const input=$("#messageInput");const text=input.value.trim();if(!text||!activeChatId)return;
  const chat=chats.find(item=>item.id===activeChatId);const time=new Intl.DateTimeFormat("ru-RU",{hour:"2-digit",minute:"2-digit"}).format(new Date());
  chat.messages.push({text,time,out:true});updatePreview(chat,text);input.value="";renderMessages(chat);renderChats();
});
$("#newChatButton").addEventListener("click",()=>{$("#newChatModal").showModal();$("#newChatSearch").value="";renderSuggestions("");setTimeout(()=>$("#newChatSearch").focus(),50);});
$("#newChatSearch").addEventListener("input",event=>renderSuggestions(event.target.value.trim().toLowerCase()));
function renderSuggestions(query){
  const matches=chats.filter(chat=>chat.type==="private"&&(chat.name+" "+chat.username).toLowerCase().includes(query));
  $("#newChatSuggestions").innerHTML=matches.map(chat=>`<button class="suggestion" type="button" data-suggestion="${chat.id}">${avatarMarkup(chat)}<span><strong>${escapeHtml(chat.name)}</strong><small>${escapeHtml(chat.username)}</small></span></button>`).join("")||'<p class="suggestion-empty">Пользователи не найдены</p>';
}
$("#newChatSuggestions").addEventListener("click",event=>{const button=event.target.closest("[data-suggestion]");if(!button)return;$("#newChatModal").close();openChat(button.dataset.suggestion);});
$("#profileButton").addEventListener("click",()=>$("#profileModal").showModal());
$("#editChatsButton").addEventListener("click",()=>{editMode=!editMode;$("#editChatsButton").textContent=editMode?"Готово":"Изменить";chatList.classList.toggle("editing",editMode);chatList.querySelectorAll(".chat-item").forEach(item=>item.classList.remove("selected"));});
$("#archiveButton").addEventListener("click",()=>showToast("В архиве пока нет чатов"));
document.querySelectorAll(".bottom-tab").forEach(button=>button.addEventListener("click",()=>{const tab=button.dataset.tab;document.querySelectorAll(".bottom-tab").forEach(item=>item.classList.toggle("active",item===button));if(tab==="chats"){messenger.classList.remove("chat-open");return;}if(tab==="settings"){$("#profileModal").showModal();return;}showToast(tab==="calls"?"Звонки подключим следующим этапом":"Контакты появятся здесь");}));
$("#menuButton").addEventListener("click",()=>showToast("Дополнительные разделы появятся позже"));
$("#attachButton").addEventListener("click",()=>$("#fileInput").click());
$("#fileInput").addEventListener("change",event=>{if(event.target.files?.length)showToast("Прикрепление файлов подключим следующим этапом");event.target.value="";});
document.addEventListener("keydown",event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#searchInput").focus();}
  if(event.key==="Escape"&&messenger.classList.contains("chat-open")&&window.innerWidth<=760&&!document.querySelector("dialog[open]"))messenger.classList.remove("chat-open");
});
renderChats();
