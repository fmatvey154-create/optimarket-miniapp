const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#050706");
tg?.setBackgroundColor?.("#050706");

const games=[
  {name:"ROBLOX",tag:"ИГРОВОЙ МАРКЕТ",tone:"roblox"},
  {name:"FORTNITE",tag:"BATTLE ROYALE",tone:"fortnite"},
  {name:"BRAWL STARS",tag:"АРЕНА И БОЙ",tone:"brawl"},
  {name:"GENSHIN IMPACT",tag:"ОТКРЫТЫЙ МИР",tone:"genshin"},
  {name:"MINECRAFT",tag:"ТВОРЧЕСТВО И ВЫЖИВАНИЕ",tone:"minecraft"},
  {name:"STANDOFF 2",tag:"TACTICAL ACTION",tone:"standoff"},
  {name:"COUNTER-STRIKE 2",tag:"COMPETITIVE",tone:"cs2"},
  {name:"PUBG MOBILE",tag:"BATTLE ROYALE",tone:"pubg"},
  {name:"DOTA 2",tag:"STRATEGY",tone:"dota"},
  {name:"FREE FIRE",tag:"BATTLE IN STYLE",tone:"freefire"},
  {name:"VALORANT",tag:"TACTICAL SHOOTER",tone:"valorant"},
  {name:"GRAND THEFT AUTO VI",tag:"COMING TO CONSOLE",tone:"gta6"}
];
const groupA=document.querySelector("#gameGroupA");
const groupB=document.querySelector("#gameGroupB");
const track=document.querySelector("#gamesTrack");
const toast=document.querySelector("#toast");

function makeCard(game){
  const card=document.createElement("button");
  card.type="button";
  card.className="game-card game-card-"+game.tone;
  const artwork=document.createElement("img");artwork.src="assets/games/"+game.tone+".svg";artwork.alt="";artwork.loading="lazy";artwork.addEventListener("load",()=>artwork.classList.add("loaded"));card.appendChild(artwork);
  card.setAttribute("aria-label","Открыть раздел "+game.name);
  const glow=document.createElement("span");
  glow.className="banner-orbit";
  const eyebrow=document.createElement("span");
  eyebrow.className="banner-eyebrow";
  eyebrow.textContent=game.tag;
  const title=document.createElement("span");
  title.className="game-name";
  title.textContent=game.name;
  const mark=document.createElement("span");
  mark.className="banner-mark";
  mark.textContent=game.name.split(" ").map(part=>part[0]).join("").slice(0,3);
  card.append(glow,eyebrow,mark,title);
  card.addEventListener("click",()=>openDirectorySection(game.tone));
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

function openDirectorySection(section){
  if(categories[section]){
    loadListings("",section);
    document.querySelector("#listingsSection")?.scrollIntoView({behavior:"smooth",block:"start"});
  }else{
    notify("Выбери категорию "+section.toUpperCase()+" в форме объявления");
  }
  tg?.HapticFeedback?.impactOccurred?.("light");
}
document.querySelector("#categoryButtons").addEventListener("click",event=>{
  const button=event.target.closest("[data-section]");
  if(button)openDirectorySection(button.dataset.section);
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
    if(button.dataset.provider==="Telegram" && tg?.initData){closeSheet("authModal");notify("Вы вошли через Telegram");return;}
    notify("Для входа открой OPTIMARKET через Telegram-бота");
  });
});
document.querySelector("#emailAuthForm").addEventListener("submit",event=>{
  event.preventDefault();
  notify("Вход по почте скоро станет доступен");
});

function setPreference(key,enabled,className,button){
  document.body.classList.toggle(className,!enabled);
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
glowToggle.addEventListener("click",()=>setPreference("glow",!glowToggle.classList.contains("active"),"no-glow",glowToggle));
glassToggle.addEventListener("click",()=>setPreference("glass",!glassToggle.classList.contains("active"),"no-glass",glassToggle));
motionToggle.addEventListener("click",()=>setPreference("motion",!motionToggle.classList.contains("active"),"no-motion",motionToggle));
applyTheme((()=>{try{return localStorage.getItem("opti-theme")||"dark"}catch{return"dark"}})());

document.querySelector("#resetSettings").addEventListener("click",()=>{
  try{["opti-theme","opti-glow","opti-glass","opti-motion"].forEach(key=>localStorage.removeItem(key))}catch{}
  setPreference("glow",true,"no-glow",glowToggle);
  setPreference("glass",true,"no-glass",glassToggle);
  setPreference("motion",true,"no-motion",motionToggle);
  applyTheme("dark");
  notify("Настройки сброшены");
});

const listingForm=document.querySelector("#listingForm");
const listingsGrid=document.querySelector("#listingsGrid");
const listingCategory=document.querySelector('#listingCategory');
const listingGameSelect=document.querySelector('#listingGameSelect');
const listingGameField=document.querySelector('#listingGameField');
const categories={"roblox":[["limited_item","Limited-предметы"],["game_item","Предметы плейсов"],["design_service","Дизайн и создание контента"],["coaching","Обучение и помощь"]],"fortnite":[["official_gift","Официальные подарки"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"brawl":[["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"genshin":[["coaching","Обучение и гайды"],["creative_service","Творческие услуги"]],"minecraft":[["server_items","Игровые предметы"],["server_resources","Ресурсы"],["server_armor","Броня"],["server_tools","Инструменты"],["server_pets","Питомцы"],["building","Строительство"],["maps","Карты и миры"],["textures","Текстуры и оформление"]],"standoff":[["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"cs2":[["steam_items","Предметы Steam с разрешённым обменом"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"pubg":[["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"dota":[["steam_items","Предметы Steam с разрешённым обменом"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"freefire":[["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"valorant":[["official_gift","Официальные подарки"],["coaching","Обучение и тренировки"]],"telegram":[["collectible_gifts","Коллекционные подарки с официальной передачей"],["creative_service","Дизайн и оформление"]],"gta6":[["activation_key","Ключи активации"],["digital_copy","Цифровые версии"],["physical_copy","Физические копии"],["guides","Гайды и услуги"]]};
function syncGameField(){const needsGame=listingGameSelect?.value==='minecraft' && ['server_items','server_resources','server_armor','server_tools','server_pets'].includes(listingCategory?.value);if(listingGameField)listingGameField.hidden=!needsGame;const gameInput=document.querySelector('#listingGame');if(gameInput){gameInput.required=needsGame;if(!needsGame)gameInput.value='';}}
function populateListingCategories(){const items=categories[listingGameSelect?.value||'']||[];listingCategory.innerHTML=items.length?'<option value="">Выбери категорию</option>'+items.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join(''):'<option value="">Сначала выбери игру</option>';listingCategory.disabled=!items.length;syncGameField();}
listingGameSelect?.addEventListener('change',populateListingCategories);listingCategory?.addEventListener('change',syncGameField);populateListingCategories();
function escapeText(value){return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
async function loadListings(category="",game=""){
  if(!listingsGrid)return;
  listingsGrid.innerHTML='<p class="listings-empty">Загружаем объявления…</p>';
  try{
    const params=new URLSearchParams();if(category)params.set("category",category);if(game)params.set("game",game);const response=await fetch("/api/listings"+(params.toString()?"?"+params.toString():""));
    if(!response.ok)throw new Error("Не удалось загрузить объявления");
    const data=await response.json();
    const items=data.listings||[];
    if(!items.length){listingsGrid.innerHTML='<p class="listings-empty">Пока нет объявлений. Можно стать первым!</p>';return;}
    listingsGrid.innerHTML=items.map(item=>{
      const imageSource=item.image_url||('assets/games/'+(item.game_slug||'roblox')+'.svg');const image='<img src="'+escapeText(imageSource)+'" alt="" loading="lazy">';
      const price=(Number(item.price_minor||0)/100).toLocaleString("ru-RU",{minimumFractionDigits:0,maximumFractionDigits:2})+" ₽";
      const categoryLabel=(categories[item.game_slug]||[]).find(([key])=>key===item.category)?.[1]||item.category;
      const gameLabel=({roblox:"Roblox",fortnite:"Fortnite",brawl:"Brawl Stars",genshin:"Genshin Impact",minecraft:"Minecraft",standoff:"Standoff 2",cs2:"Counter-Strike 2",pubg:"PUBG Mobile",dota:"Dota 2",freefire:"Free Fire",valorant:"VALORANT",telegram:"Telegram",gta6:"GTA VI"})[item.game_slug]||"Игра";
      return '<article class="listing-card">'+image+'<div class="listing-card-body"><span class="listing-category">'+escapeText(categoryLabel.toUpperCase())+'</span><h3>'+escapeText(item.title)+'</h3><p>'+escapeText(item.description)+'</p><small>'+escapeText(item.game_name||gameLabel)+'</small><strong>'+price+'</strong></div></article>';
    }).join("");
  }catch(error){listingsGrid.innerHTML='<p class="listings-empty">Не удалось загрузить объявления. Попробуй обновить страницу.</p>';}
}
document.querySelector("#refreshListings")?.addEventListener("click",()=>loadListings());
listingForm?.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!tg?.initData){notify("Открой приложение через Telegram-бота для публикации");return;}
  const submit=listingForm.querySelector('button[type="submit"]');
  submit.disabled=true;submit.textContent="Публикуем…";
  const payload={
    gameSlug:listingGameSelect.value,
    category:document.querySelector("#listingCategory").value,
    title:document.querySelector("#listingTitle").value.trim(),
    description:document.querySelector("#listingDescription").value.trim(),
    gameName:!listingGameField.hidden?document.querySelector("#listingGame").value.trim():null,
    price:document.querySelector("#listingPrice").value,
    imageUrl:document.querySelector("#listingImage").value.trim()||null
  };
  try{
    const response=await fetch("/api/listings",{method:"POST",headers:{"content-type":"application/json","X-Telegram-Init-Data":tg.initData},body:JSON.stringify(payload)});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||"Ошибка публикации");
    listingForm.reset();populateListingCategories();closeSheet("createModal");notify("Объявление опубликовано!");
    await loadListings();
    document.querySelector("#listingsSection")?.scrollIntoView({behavior:"smooth",block:"start"});
  }catch(error){notify(error.message||"Не удалось опубликовать объявление");}
  finally{submit.disabled=false;submit.textContent="Опубликовать объявление";}
});
if(tg?.initDataUnsafe?.user){
  document.querySelectorAll("[data-provider='Telegram']").forEach(button=>button.textContent="Продолжить с Telegram");
}
loadListings();

