const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#050706");
tg?.setBackgroundColor?.("#050706");

const games=[
  {name:"ADOPT ME!",universeId:"383310974"},
  {name:"MURDER MYSTERY 2",universeId:"66654135"},
  {name:"GROW A GARDEN",universeId:"7436755782"},
  {name:"STEAL\u00A0A\u00A0BRAINROT",universeId:"7709344486"},
  {name:"STEAL\u00A0AN\u00A0EGG",universeId:"10563114921"},
  {name:"BLADE BALL",universeId:"4777817887"},
  {name:"BROOKHAVEN",universeId:"1686885941"}
];
const groupA=document.querySelector("#gameGroupA");
const groupB=document.querySelector("#gameGroupB");
const track=document.querySelector("#gamesTrack");
const toast=document.querySelector("#toast");
const iconCache=new Map();

function getGameThumbnail(universeId){
  if(!iconCache.has(universeId)){
    const request=fetch("/api/game-thumbnail?universeId="+encodeURIComponent(universeId))
      .then(response=>{if(!response.ok)throw new Error("Thumbnail request failed");return response.json()})
      .then(result=>result.imageUrl||null)
      .catch(()=>null);
    iconCache.set(universeId,request);
  }
  return iconCache.get(universeId);
}

function makeCard(game){
  const card=document.createElement("article");
  card.className="game-card";
  const image=document.createElement("img");
  image.alt=game.name;
  image.loading="eager";
  image.decoding="async";
  const label=document.createElement("span");
  label.className="game-name";
  label.textContent=game.name;
  const accent=document.createElement("span");
  accent.className="game-accent";
  card.append(image,accent,label);
  getGameThumbnail(game.universeId).then(url=>{
    if(!url){card.classList.add("image-fallback");return}
    image.src=url;
  });
  image.addEventListener("error",()=>{image.style.display="none";card.classList.add("image-fallback")});
  image.addEventListener("load",()=>{if(image.naturalWidth>0)image.classList.add("loaded")});
  return card;
}

games.forEach(game=>groupA.appendChild(makeCard(game)));
games.forEach(game=>groupB.appendChild(makeCard(game)));
requestAnimationFrame(()=>setTimeout(()=>track.classList.add("animate"),180));

function notify(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer=setTimeout(()=>toast.classList.remove("show"),1900);
}

document.querySelector("#categoryButtons").addEventListener("click",event=>{
  const button=event.target.closest("[data-section]");
  if(!button)return;
  const labels={accounts:"Роблокс аккаунты",passes:"Пассы",robux:"Донат робуксов",items:"Предметы плейсов"};
  notify("Раздел «"+labels[button.dataset.section]+"» скоро откроется");
  tg?.HapticFeedback?.impactOccurred?.("light");
});

function openSheet(id){
  const sheet=document.getElementById(id);
  if(!sheet)return;
  sheet.hidden=false;
  document.body.style.overflow="hidden";
  tg?.HapticFeedback?.impactOccurred?.("light");
}
function closeSheet(id){
  const sheet=document.getElementById(id);
  if(!sheet)return;
  sheet.hidden=true;
  if(!document.querySelector(".modal-backdrop:not([hidden])"))document.body.style.overflow="";
}
function openAuth(){openSheet("authModal")}
document.querySelector("#profileButton").addEventListener("click",openAuth);
document.querySelector("#dockProfileButton").addEventListener("click",openAuth);
document.querySelector("#settingsButton").addEventListener("click",()=>openSheet("settingsModal"));
document.querySelector("#createButton").addEventListener("click",()=>openSheet("createModal"));

document.querySelectorAll("[data-close]").forEach(button=>{
  button.addEventListener("click",()=>closeSheet(button.dataset.close));
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop=>{
  backdrop.addEventListener("click",event=>{
    if(event.target===backdrop)closeSheet(backdrop.id);
  });
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    document.querySelectorAll(".modal-backdrop:not([hidden])").forEach(sheet=>closeSheet(sheet.id));
  }
});

document.querySelectorAll("[data-provider]").forEach(button=>{
  button.addEventListener("click",()=>{
    const provider=button.dataset.provider;
    notify("Вход через "+provider+" подключим после настройки авторизации");
  });
});
document.querySelector("#emailAuthForm").addEventListener("submit",event=>{
  event.preventDefault();
  notify("Вход по почте скоро станет доступен");
});

function setPreference(key,enabled,className,button){
  document.body.classList.toggle(className,enabled);
  button.classList.toggle("active",enabled);
  button.setAttribute("aria-checked",String(enabled));
  try{localStorage.setItem("opti-"+key,enabled?"1":"0")}catch{}
}
function readPreference(key,fallback){
  try{
    const value=localStorage.getItem("opti-"+key);
    return value===null?fallback:value==="1";
  }catch{return fallback}
}
function applyTheme(theme){
  document.body.classList.toggle("light-theme",theme==="light");
  document.querySelectorAll("[data-theme]").forEach(button=>button.classList.toggle("active",button.dataset.theme===theme));
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="light"?"#edf3ed":"#050706");
  tg?.setHeaderColor?.(theme==="light"?"#edf3ed":"#050706");
  tg?.setBackgroundColor?.(theme==="light"?"#edf3ed":"#050706");
  try{localStorage.setItem("opti-theme",theme)}catch{}
}
document.querySelectorAll("[data-theme]").forEach(button=>{
  button.addEventListener("click",()=>applyTheme(button.dataset.theme));
});
const glowToggle=document.querySelector("#glowToggle");
const glassToggle=document.querySelector("#glassToggle");
const motionToggle=document.querySelector("#motionToggle");
setPreference("glow",readPreference("glow",true),"no-glow",glowToggle);
setPreference("glass",readPreference("glass",true),"no-glass",glassToggle);
setPreference("motion",readPreference("motion",true),"no-motion",motionToggle);
glowToggle.addEventListener("click",()=>setPreference("glow",!document.body.classList.contains("no-glow"),"no-glow",glowToggle));
glassToggle.addEventListener("click",()=>setPreference("glass",!document.body.classList.contains("no-glass"),"no-glass",glassToggle));
motionToggle.addEventListener("click",()=>setPreference("motion",!document.body.classList.contains("no-motion"),"no-motion",motionToggle));
applyTheme((()=>{try{return localStorage.getItem("opti-theme")||"dark"}catch{return"dark"}})());

document.querySelector("#resetSettings").addEventListener("click",()=>{
  try{["opti-theme","opti-glow","opti-glass","opti-motion"].forEach(key=>localStorage.removeItem(key))}catch{}
  setPreference("glow",true,"no-glow",glowToggle);
  setPreference("glass",true,"no-glass",glassToggle);
  setPreference("motion",true,"no-motion",motionToggle);
  applyTheme("dark");
  notify("Настройки сброшены");
});

document.querySelectorAll("[data-create]").forEach(button=>{
  button.addEventListener("click",()=>{
    const kind=button.dataset.create;
    closeSheet("createModal");
    notify("Создание: "+kind+" — скоро откроется");
  });
});
