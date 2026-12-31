const tg=window.Telegram?.WebApp;
const optiPlatform=(()=>{
  const telegramPlatform=String(tg?.platform||"").toLowerCase();
  const ua=navigator.userAgent||"";
  if(telegramPlatform==="android"||/android/i.test(ua))return "android";
  if(telegramPlatform==="ios"||/iphone|ipad|ipod/i.test(ua))return "ios";
  return "ios";
})();
document.documentElement.classList.add("platform-"+optiPlatform);
document.body.classList.add("platform-"+optiPlatform);
tg?.ready();
tg?.expand();
const optiChromeColor=optiPlatform==="ios"?"#ffffff":"#050706";
tg?.setHeaderColor?.(optiChromeColor);
tg?.setBackgroundColor?.(optiChromeColor);

const games=[
  {name:"ROBLOX",tag:"ИГРОВОЙ МАРКЕТ",tone:"roblox",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/30/a7/1f/30a71f9b-3ef2-0eee-77b0-fa164a1f4f5f/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",banner:"https://hypeabis.id/assets/content/Roblox_Copr_202508261628451756200525_crop.jpg",bannerIOS:"assets/winter/roblox.webp",logoArt:false},
  {name:"FORTNITE",tag:"BATTLE ROYALE",tone:"fortnite",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/f5/8f/9bf58f21-c585-e524-03cb-097571b8bbdb/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",banner:"https://assets.nintendo.com/image/upload/c_fill%2Cw_1200/q_auto%3Abest/f_auto/dpr_2.0/ncom/fr_CA/games/switch/f/fortnite-switch/hero",logoArt:false},
  {name:"BRAWL STARS",tag:"АРЕНА И БОЙ",tone:"brawl",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/06/9c/ab/069cab4d-bf33-454f-8af6-bc53558924d7/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-85-220.png/512x512bb.jpg",banner:"https://prod.assets.earlygamecdn.com/images/Brawl-Stars-Codes_2025-12-05-084900_ttsw.jpg?transform=Banner+Webp",logoArt:false},
  {name:"GENSHIN IMPACT",tag:"ОТКРЫТЫЙ МИР",tone:"genshin",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/58/a4/6f/58a46f7f-3244-effe-1f45-d07360d5cd6c/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",banner:"https://fastcdn.hoyoverse.com/content-v2/hk4e/160135/955c15d941c59a310054b5b362cc8657_3903070371413693894.jpg",logoArt:false},
  {name:"MINECRAFT",tag:"ТВОРЧЕСТВО И ВЫЖИВАНИЕ",tone:"minecraft",icon:"https://is4-ssl.mzstatic.com/image/thumb/Purple123/v4/10/29/2f/10292fd0-d87a-6856-7523-f67fa8051df7/AppIcon-0-1x_U007emarketing-0-85-220-9.png/512x512bb.jpg",banner:"https://m9ucxvccuvc8ygly.public.blob.vercel-storage.com/games/minecraft-bedrock-server-hosting-1770734002030.webp",logoArt:false},
  {name:"STANDOFF 2",tag:"TACTICAL ACTION",tone:"standoff",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a2/9e/37/a29e3709-5546-bb08-4790-26f11cf37ecc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",banner:"https://i.ytimg.com/vi/qa7M9wm5ZfA/maxresdefault.jpg",logoArt:false},
  {name:"COUNTER-STRIKE 2",tag:"COMPETITIVE",tone:"cs2",icon:"https://www.crshr.fun/images/games/cs2.png",banner:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Counter_Strike_2_Logo.png/960px-Counter_Strike_2_Logo.png",logoArt:false},
  {name:"PUBG MOBILE",tag:"BATTLE ROYALE",tone:"pubg",icon:"https://i.pinimg.com/originals/8c/68/ae/8c68aeeb39d99f0219e6868e42a0b008.png",banner:"https://cdn.neowin.com/news/images/uploaded/2020/08/1598292310_pubgmoile.jpg",bannerIOS:"assets/winter/pubg-mobile.webp",logoArt:false},
  {name:"DOTA 2",tag:"STRATEGY",tone:"dota",icon:"https://cdn.patchbot.io/images/games/dota_2_sm.png",banner:"https://gfn.ru/media/images/wide_art_image-dota-2-419c8f8b.original.jpg",logoArt:false},
  {name:"FREE FIRE",tag:"BATTLE IN STYLE",tone:"freefire",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/bf/97/dcbf97dc-5ddd-b7ff-7412-6a90acec45be/AppIcon-1724779650-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg",banner:"https://i.pinimg.com/736x/30/91/2d/30912d321db2ef4e237e3d9417aec1ed.jpg",logoArt:false},
  {name:"VALORANT",tag:"TACTICAL SHOOTER",tone:"valorant",icon:"https://overpowered-prod.s3.us-east-2.amazonaws.com/logos/logovalorant.png",banner:"https://ss.sport-express.ru/userfiles/materials/218/2187795/1180x665.jpg",logoArt:false},
  {name:"GRAND THEFT AUTO VI",tag:"COMING TO CONSOLE",tone:"gta6",icon:"https://images.ladbible.com/resize?fit=contain&gravity=auto&quality=70&type=webp&url=https%3A%2F%2Fimages.ladbiblegroup.com%2Fv3%2Fassets%2Fbltb5d92757ac1ee045%2Fblt85290f48382b5b53%2F690dd15c566f85bbe1318079%2Fgta_6_delay_reason_.png%3Fcrop%3D675%2C675%2Cx246%2Cy0&width=1024",banner:"https://ru2-files.vgtimes.ru/gallery/main/153185/7936254216_jason_lucia_03_with_logos_landscape.webp",bannerIOS:"assets/winter/gta-vi.webp",logoArt:false},
  {name:"CHATGPT",tag:"AI И ИНСТРУМЕНТЫ",tone:"chatgpt",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/2d/27/722d272a-9d6f-d186-8a92-6a884107df8f/AppIcon-0-0-1x_U007epad-0-0-0-1-0-85-220.png/512x512bb.jpg",banner:"",bannerAndroid:"https://us1.discourse-cdn.com/openai1/optimized/4X/8/1/9/819712bb3944e47db57015afabbf8d8816fcd9b7_2_1024x576.jpeg",bannerIOS:"assets/winter/chatgpt.webp",logoArt:false},
  {name:"CLAUDE",tag:"AI И ИНСТРУМЕНТЫ",tone:"claude",icon:"https://cdn.simpleicons.org/claude/D97757",banner:"",bannerAndroid:"https://habrastorage.org/getpro/habr/upload_files/086/2f3/55b/0862f355bd54c0d115c5c220b5bd4cae.png",bannerIOS:"assets/winter/claude.webp",logoArt:false},
  {name:"МАТРЕШКА РП",tag:"РОЛЕВАЯ ИГРА",tone:"matreshka",icon:"https://fastly.mwm-storage.mwmcdn.com/raw_files/aabbc87b-a983-45b6-a6c5-7d5e19e6b429?format=webp&height=640",banner:"https://i.ytimg.com/vi/KLrRksqotSs/maxresdefault.jpg",logoArt:false},
  {name:"BLACK RUSSIA",tag:"РОЛЕВАЯ ИГРА",tone:"blackrussia",icon:"https://images.igdb.com/igdb/image/upload/t_720p/co8w58.jpg",banner:"https://ru.blackhub.games/assets/home/product-image.png",logoArt:false},
  {name:"TELEGRAM",tag:"СООБЩЕСТВА И СЕРВИСЫ",tone:"telegram",icon:"https://telegram.org/img/t_logo.png",banner:"https://wallpapers.com/images/featured/telegram-xh3106kz7obew1vv.jpg",bannerIOS:"assets/winter/telegram.webp",logoArt:true}
];
// Use the original high-resolution artwork per game. The old 2×3 JPEG sprite was too small and cropped unpredictably.
const groupA=document.querySelector("#gameGroupA");
const groupB=document.querySelector("#gameGroupB");
const track=document.querySelector("#gamesTrack");
const toast=document.querySelector("#toast");

function makeCard(game){
  const card=document.createElement("button");
  card.type="button";
  card.className="game-card game-card-"+game.tone;
  const customAI=optiPlatform==="ios"&&(game.tone==="chatgpt"||game.tone==="claude")&&!game.bannerIOS;
  if(!customAI){
    const artwork=document.createElement("img");const winterBanner=optiPlatform==="ios"&&game.bannerIOS;const legacyBanner=(optiPlatform==="android"&&game.bannerAndroid)?game.bannerAndroid:(game.banner||game.icon);artwork.src=winterBanner?game.bannerIOS:legacyBanner;artwork.alt="";artwork.loading="lazy";if(game.logoArt)artwork.classList.add("logo-art");artwork.addEventListener("load",()=>artwork.classList.add("loaded"));artwork.addEventListener("error",()=>{if(winterBanner&&!artwork.dataset.fallbackUsed&&legacyBanner){artwork.dataset.fallbackUsed="1";artwork.src=legacyBanner;}else if(!artwork.dataset.iconFallback&&game.icon){artwork.dataset.iconFallback="1";artwork.src=game.icon;}else{artwork.style.display="none";card.classList.add("banner-failed");}});card.appendChild(artwork);
  }else{
    card.classList.add("game-card-custom-ai");
    const logo=document.createElement("img");
    logo.className="game-brand-logo game-brand-logo-"+game.tone;
    logo.src=game.icon;
    logo.alt="";
    logo.setAttribute("aria-hidden","true");
    card.appendChild(logo);
  }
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

let activeGameSlug="";
const gameNames={chatgpt:"ChatGPT",claude:"Claude",matreshka:"Матрешка РП",blackrussia:"Black Russia",roblox:"Roblox",fortnite:"Fortnite",brawl:"Brawl Stars",genshin:"Genshin Impact",minecraft:"Minecraft",standoff:"Standoff 2",cs2:"Counter-Strike 2",pubg:"PUBG Mobile",dota:"Dota 2",freefire:"Free Fire",valorant:"VALORANT",telegram:"Telegram",gta6:"GTA VI"};
let activeGameCategory="recommendations";
function makeFallbackBanner(title){
  const safe=String(title).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="700" viewBox="0 0 1600 700"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#263b2d"/><stop offset=".52" stop-color="#101914"/><stop offset="1" stop-color="#050706"/></linearGradient><radialGradient id="r"><stop stop-color="#9cf36a" stop-opacity=".28"/><stop offset="1" stop-color="#9cf36a" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="700" fill="url(#g)"/><circle cx="1120" cy="250" r="520" fill="url(#r)"/><path d="M0 520 Q360 390 720 520 T1600 470 V700 H0Z" fill="#17251b"/><path d="M0 610 Q420 500 800 610 T1600 560 V700 H0Z" fill="#080d0a"/><g fill="none" stroke="#d7e5c4" stroke-opacity=".12"><path d="M0 150H1600M0 550H1600M240 0V700M1360 0V700"/></g><text x="800" y="370" text-anchor="middle" fill="#f3f5ef" font-family="Arial,sans-serif" font-size="94" font-weight="900" letter-spacing="5">'+safe+'</text><text x="800" y="435" text-anchor="middle" fill="#a8bdab" font-family="Arial,sans-serif" font-size="25" letter-spacing="12">OPTIMARKET</text></svg>';
  return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function openDirectorySection(section){
  if(!categories[section]){notify("Раздел скоро появится");return;}
  activeGameSlug=section;
  activeGameCategory="recommendations";
  const page=document.querySelector("#gameCategoryPage");
  page.querySelector("#gameCategoryTitle").textContent=gameNames[section]||section.toUpperCase();
  const artwork=games.find(game=>game.tone===section);
  const categoryBanner=page.querySelector("#gameCategoryBanner");
  const bannerWrap=page.querySelector(".game-category-banner-wrap");
  bannerWrap.dataset.fallbackTitle=gameNames[section]||section.toUpperCase();
  bannerWrap.style.backgroundImage="";
  delete bannerWrap.dataset.winterBanner;
  const winterBanner=optiPlatform==="ios"&&artwork?.bannerIOS;const legacyBanner=(optiPlatform==="android"&&artwork?.bannerAndroid)?artwork.bannerAndroid:artwork?.banner;
  categoryBanner.onload=()=>{categoryBanner.hidden=false;};categoryBanner.onerror=()=>{if(winterBanner&&!categoryBanner.dataset.winterFallback&&legacyBanner){categoryBanner.dataset.winterFallback="1";categoryBanner.src=legacyBanner;return;}if(!categoryBanner.dataset.iconFallback&&artwork?.icon){categoryBanner.dataset.iconFallback="1";categoryBanner.classList.add("is-icon-fallback");categoryBanner.src=artwork.icon;return;}categoryBanner.hidden=true;};categoryBanner.removeAttribute("data-icon-fallback");categoryBanner.removeAttribute("data-winter-fallback");categoryBanner.classList.remove("is-icon-fallback");
  if(winterBanner||legacyBanner){
    categoryBanner.hidden=false;
    categoryBanner.src=winterBanner?artwork.bannerIOS:legacyBanner;
    categoryBanner.alt=(gameNames[section]||section)+" — баннер";
  }else{
    categoryBanner.removeAttribute("src");
    categoryBanner.hidden=true;
  }
  const tabs=page.querySelector("#gameCategoryTabs");
  tabs.innerHTML='<button class="game-category-tab active" type="button" data-category="recommendations">Рекомендации</button>'+categories[section].map(([value,label])=>'<button class="game-category-tab" type="button" data-category="'+escapeText(value)+'">'+escapeText(label)+'</button>').join("");
  page.hidden=false;
  requestAnimationFrame(()=>page.classList.add("is-open"));
  document.body.style.overflow="hidden";
  document.querySelector("#listingsSection").hidden=true;
  renderGameCategory("recommendations");
  tg?.HapticFeedback?.impactOccurred?.("light");
}
function renderGameCategory(category){
  activeGameCategory=category;
  const page=document.querySelector("#gameCategoryPage");
  page.querySelectorAll(".game-category-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.category===category));
  const heading=page.querySelector("#gameRecommendationsTitle");
  heading.textContent=category==="recommendations"?"Рекомендации":(categories[activeGameSlug]||[]).find(([key])=>key===category)?.[1]||"Объявления";
  loadListings(category==="recommendations"?"":category,activeGameSlug,page.querySelector("#gameRecommendationsGrid"));
}
function closeGameCategoryPage(){
  const page=document.querySelector("#gameCategoryPage");
  page.classList.remove("is-open");
  setTimeout(()=>{page.hidden=true;document.body.style.overflow="";},320);
}
function openCategoryListings(category){
  const listingsSection=document.querySelector("#listingsSection");
  const categoryLabel=(categories[activeGameSlug]||[]).find(([key])=>key===category)?.[1]||category;
  listingsSection.hidden=false;
  listingsSection.querySelector(".listings-heading span").textContent=(gameNames[activeGameSlug]||"ИГРА")+" · "+categoryLabel.toUpperCase();
  closeGameCategoryPage();
  loadListings(category,activeGameSlug);
  listingsSection.scrollIntoView({behavior:"smooth",block:"start"});
  tg?.HapticFeedback?.impactOccurred?.("light");
}
document.querySelector("#categoryButtons").addEventListener("click",event=>{
  const button=event.target.closest("[data-section]");
  if(button)openDirectorySection(button.dataset.section);
});
document.querySelector("#gameCategoryTabs").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");
  if(button)renderGameCategory(button.dataset.category);
});
document.querySelector("#gameCategoryBack").addEventListener("click",closeGameCategoryPage);
document.querySelector("#catalogBack").addEventListener("click",()=>openDirectorySection(activeGameSlug));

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
  if(id==="profileModal"){
    sheet.classList.remove("is-open");
    setTimeout(()=>{sheet.hidden=true;document.body.style.overflow="";},320);
    return;
  }
  sheet.hidden=true;
  if(!document.querySelector(".modal-backdrop:not([hidden])"))document.body.style.overflow="";
}
function openProfilePage(){
  const page=document.querySelector("#profileModal");
  page.hidden=false;
  document.body.style.overflow="hidden";
  requestAnimationFrame(()=>page.classList.add("is-open"));
  tg?.HapticFeedback?.impactOccurred?.("light");
  loadMyProfile();
}
function openAuth(){if(tg?.initData){openProfilePage();}else{openSheet("authModal")}}
document.querySelector("#profileButton").addEventListener("click",openAuth);

const dock=document.querySelector("#bottomDock");
const dockItems=["profile","create","settings"];
let dockSwipeStart=null;
let dockSuppressClickUntil=0;
const dockIndicator=dock.querySelector(".dock-glass-indicator");
function closeDockViews(){
  ["authModal","settingsModal","createModal"].forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=true;});
  const profile=document.querySelector("#profileModal");
  profile.classList.remove("is-open");
  profile.hidden=true;
  document.body.style.overflow="";
}
function activateDock(section,openView=true){
  const index=Math.max(0,dockItems.indexOf(section));
  dock.style.setProperty("--dock-index",String(index));
  dockIndicator.style.transform="translateX("+(index*100)+"%)";
  dock.querySelectorAll("[data-dock]").forEach(button=>{
    const active=button.dataset.dock===section;
    button.classList.toggle("is-active",active);
    if(active)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
  });
  if(!openView)return;
  closeDockViews();
  if(section==="profile")openAuth();
  if(section==="create")openSheet("createModal");
  if(section==="settings")openSheet("settingsModal");
}
dock.querySelectorAll("[data-dock]").forEach(button=>{
  button.addEventListener("click",()=>{if(Date.now()<dockSuppressClickUntil)return;activateDock(button.dataset.dock);});
});
dock.addEventListener("pointerdown",event=>{
  if(event.pointerType==="mouse")return;
  try{dock.setPointerCapture(event.pointerId);}catch{}
  dockSwipeStart={x:event.clientX,y:event.clientY};
});
dock.addEventListener("pointerup",event=>{
  if(!dockSwipeStart)return;
  const dx=event.clientX-dockSwipeStart.x;
  const dy=event.clientY-dockSwipeStart.y;
  dockSwipeStart=null;
  if(Math.abs(dx)<38||Math.abs(dx)<Math.abs(dy)*1.2)return;
  const current=Number(dock.style.getPropertyValue("--dock-index")||0);
  const steps=Math.max(1,Math.round(Math.abs(dx)/90));
  const next=Math.max(0,Math.min(2,current+(dx<0?steps:-steps)));
  if(next!==current){dockSuppressClickUntil=Date.now()+420;activateDock(dockItems[next]);}
});
dock.addEventListener("pointercancel",()=>{dockSwipeStart=null;});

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
  if(optiPlatform==="android")theme="dark";
  if(optiPlatform==="ios")theme="light";
  document.body.classList.toggle("light-theme",theme==="light");
  document.querySelectorAll("[data-theme]").forEach(button=>button.classList.toggle("active",button.dataset.theme===theme));
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",optiPlatform==="ios"?"#ffffff":"#050706");
  const chromeColor=optiPlatform==="ios"?"#ffffff":"#050706";
  tg?.setHeaderColor?.(chromeColor);
  tg?.setBackgroundColor?.(chromeColor);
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
applyTheme(optiPlatform==="ios"?"light":"dark");

document.querySelector("#resetSettings").addEventListener("click",()=>{
  try{["opti-theme","opti-glow","opti-glass","opti-motion"].forEach(key=>localStorage.removeItem(key))}catch{}
  setPreference("glow",true,"no-glow",glowToggle);
  setPreference("glass",true,"no-glass",glassToggle);
  setPreference("motion",true,"no-motion",motionToggle);
  applyTheme(optiPlatform==="ios"?"light":"dark");
  notify("Настройки сброшены");
});

const listingForm=document.querySelector("#listingForm");
const listingsGrid=document.querySelector("#listingsGrid");
const listingCategory=document.querySelector('#listingCategory');
const listingGameSelect=document.querySelector('#listingGameSelect');
const listingGameField=document.querySelector('#listingGameField');
const categories={"chatgpt":[["account","Аккаунты и доступ"],["subscription","Подписки и услуги"],["service","Услуги"]],"claude":[["account","Аккаунты и доступ"],["subscription","Подписки и услуги"],["service","Услуги"]],"matreshka":[["account","Аккаунты"],["currency","Игровая валюта"],["items","Предметы"],["boost","Услуги и бусты"]],"blackrussia":[["account","Аккаунты"],["currency","Игровая валюта"],["items","Предметы"],["boost","Услуги и бусты"]],"roblox":[["robux","Robux и пополнение"],["limited_item","Limited-предметы"],["game_item","Предметы плейсов"],["boost","Буст и прокачка"],["coaching","Обучение и помощь"],["design_service","Дизайн и создание контента"],["creative_service","Услуги"],["subscription","Подписки и доступные официальные предложения"]],"fortnite":[["game_currency","V-Bucks и официальное пополнение"],["official_gift","Официальные подарки"],["game_item","Игровые предметы"],["boost","Тренировки и буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"brawl":[["game_currency","Самоцветы и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст и прокачка навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"genshin":[["game_currency","Кристаллы и официальное пополнение"],["game_item","Игровые материалы и предметы"],["boost","Помощь с прокачкой"],["coaching","Обучение и гайды"],["creative_service","Творческие услуги"]],"minecraft":[["server_items","Игровые предметы"],["server_resources","Ресурсы"],["server_armor","Броня"],["server_tools","Инструменты"],["server_pets","Питомцы"],["building","Строительство"],["maps","Карты и миры"],["textures","Текстуры и оформление"],["server_currency","Валюта серверов"],["server_boost","Услуги и помощь на серверах"]],"standoff":[["game_currency","Gold и официальное пополнение"],["game_item","Предметы и скины"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"cs2":[["steam_items","Предметы Steam с разрешённым обменом"],["game_item","Скины и предметы"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"pubg":[["game_currency","UC и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"dota":[["steam_items","Предметы Steam с разрешённым обменом"],["game_item","Скины и предметы"],["boost","Буст навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"freefire":[["game_currency","Алмазы и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"valorant":[["game_currency","VP и официальное пополнение"],["official_gift","Официальные подарки"],["game_item","Предметы и косметика"],["boost","Тренировки и буст навыков"],["coaching","Обучение и тренировки"]],"telegram":[["collectible_gifts","Коллекционные подарки с официальной передачей"],["game_currency","Stars и официальное пополнение"],["creative_service","Дизайн и оформление"]],"gta6":[["activation_key","Ключи активации"],["digital_copy","Цифровые версии"],["physical_copy","Физические копии"],["guides","Гайды и услуги"]]};
function syncGameField(){const needsGame=listingGameSelect?.value==='minecraft' && ['server_items','server_resources','server_armor','server_tools','server_pets'].includes(listingCategory?.value);if(listingGameField)listingGameField.hidden=!needsGame;const gameInput=document.querySelector('#listingGame');if(gameInput){gameInput.required=needsGame;if(!needsGame)gameInput.value='';}}
function populateListingCategories(){const items=categories[listingGameSelect?.value||'']||[];listingCategory.innerHTML=items.length?'<option value="">Выбери категорию</option>'+items.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join(''):'<option value="">Сначала выбери игру</option>';listingCategory.disabled=!items.length;syncGameField();}
listingGameSelect?.addEventListener('change',populateListingCategories);listingCategory?.addEventListener('change',syncGameField);populateListingCategories();
const pickerRoot=document.querySelector("#optiPicker");
const pickerTitle=document.querySelector("#optiPickerTitle");
const pickerSearch=document.querySelector("#optiPickerSearch");
const pickerList=document.querySelector("#optiPickerList");
const pickerClose=document.querySelector("#optiPickerClose");
let activePicker=null;
const pickerLabels={listingGameSelect:"Выбери игру",listingCategory:"Выбери категорию"};
function refreshPickerTrigger(select){
  const trigger=document.querySelector('[data-picker="'+select.id+'"]');
  if(!trigger)return;
  const option=select.options[select.selectedIndex];
  const value=trigger.querySelector(".opti-select-value");
  value.textContent=option?.value?option.textContent:(select.id==="listingGameSelect"?"Выбери игру":(select.disabled?"Сначала выбери игру":"Выбери категорию"));
  value.classList.toggle("is-placeholder",!option?.value);
  trigger.disabled=select.disabled;
  trigger.classList.toggle("is-disabled",select.disabled);
}
function renderPickerOptions(){
  if(!activePicker)return;
  const query=pickerSearch.value.trim().toLocaleLowerCase("ru");
  const options=[...activePicker.options].filter(option=>option.value&&option.textContent.toLocaleLowerCase("ru").includes(query));
  pickerList.innerHTML=options.length?options.map(option=>{
    const selected=option.value===activePicker.value;
    const mark=activePicker.id==="listingGameSelect"?option.textContent.trim().slice(0,1).toUpperCase():"";
    return '<button class="opti-picker-option'+(selected?' is-selected':'')+'" type="button" role="option" aria-selected="'+selected+'" data-value="'+escapeText(option.value)+'"><span class="opti-picker-mark">'+escapeText(mark||"✦")+'</span><span class="opti-picker-option-name">'+escapeText(option.textContent)+'</span><span class="opti-picker-check">'+(selected?"✓":"")+'</span></button>';
  }).join(""):'<div class="opti-picker-empty">Ничего не найдено</div>';
}
function openPicker(selectId){
  const select=document.getElementById(selectId);
  if(!select||select.disabled)return;
  activePicker=select;
  pickerTitle.textContent=pickerLabels[selectId]||"Выбери вариант";
  pickerSearch.value="";
  pickerSearch.placeholder=selectId==="listingGameSelect"?"Найти игру...":"Найти категорию...";
  renderPickerOptions();
  pickerRoot.hidden=false;
  document.body.classList.add("opti-picker-open");
  document.querySelector('[data-picker="'+selectId+'"]')?.setAttribute("aria-expanded","true");
  requestAnimationFrame(()=>pickerSearch.focus({preventScroll:true}));
}
function closePicker(){
  if(activePicker)document.querySelector('[data-picker="'+activePicker.id+'"]')?.setAttribute("aria-expanded","false");
  pickerRoot.hidden=true;
  document.body.classList.remove("opti-picker-open");
  activePicker=null;
}
document.querySelectorAll("[data-picker]").forEach(button=>button.addEventListener("click",()=>openPicker(button.dataset.picker)));
pickerClose?.addEventListener("click",closePicker);
pickerRoot?.addEventListener("click",event=>{if(event.target===pickerRoot)closePicker();});
pickerSearch?.addEventListener("input",renderPickerOptions);
pickerList?.addEventListener("click",event=>{
  const option=event.target.closest("[data-value]");
  if(!option||!activePicker)return;
  activePicker.value=option.dataset.value;
  activePicker.dispatchEvent(new Event("change",{bubbles:true}));
  refreshPickerTrigger(activePicker);
  if(activePicker===listingGameSelect)refreshPickerTrigger(listingCategory);
  closePicker();
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!pickerRoot.hidden)closePicker();});
listingGameSelect?.addEventListener("change",()=>refreshPickerTrigger(listingGameSelect));
listingCategory?.addEventListener("change",()=>refreshPickerTrigger(listingCategory));
refreshPickerTrigger(listingGameSelect);
refreshPickerTrigger(listingCategory);

function escapeText(value){return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
async function loadListings(category="",game=""){
  if(!listingsGrid)return;
  targetGrid.innerHTML='<p class="listings-empty">Загружаем объявления…</p>';
  try{
    const params=new URLSearchParams();if(category)params.set("category",category);if(game)params.set("game",game);const response=await fetch("/api/listings"+(params.toString()?"?"+params.toString():""));
    if(!response.ok)throw new Error("Не удалось загрузить объявления");
    const data=await response.json();
    const items=data.listings||[];
    if(!items.length){targetGrid.innerHTML='<p class="listings-empty">Пока нет объявлений. Можно стать первым!</p>';return;}
    targetGrid.innerHTML=items.map(item=>{
      const imageSource=item.image_url||('assets/games/'+(item.game_slug||'roblox')+'.svg');const image='<img src="'+escapeText(imageSource)+'" alt="" loading="lazy">';
      const price=(Number(item.price_minor||0)/100).toLocaleString("ru-RU",{minimumFractionDigits:0,maximumFractionDigits:2})+" ₽";
      const categoryLabel=(categories[item.game_slug]||[]).find(([key])=>key===item.category)?.[1]||item.category;
      const gameLabel=({roblox:"Roblox",fortnite:"Fortnite",brawl:"Brawl Stars",genshin:"Genshin Impact",minecraft:"Minecraft",standoff:"Standoff 2",cs2:"Counter-Strike 2",pubg:"PUBG Mobile",dota:"Dota 2",freefire:"Free Fire",valorant:"VALORANT",telegram:"Telegram",gta6:"GTA VI"})[item.game_slug]||"Игра";
      const searchText=[item.title,item.description,item.game_name,gameLabel,categoryLabel,item.seller_username].join(" ").toLocaleLowerCase("ru");
      return '<article class="listing-card" data-search="'+escapeText(searchText)+'" data-price="'+Number(item.price_minor||0)+'">'+image+'<div class="listing-card-body"><span class="listing-category">'+escapeText(categoryLabel.toUpperCase())+'</span><h3>'+escapeText(item.title)+'</h3><p>'+escapeText(item.description)+'</p><small>'+escapeText(item.game_name||gameLabel)+'</small><small>Продавец: @'+escapeText(item.seller_username||"пользователь")+'</small><small class="seller-rating">'+(item.seller_rating?'★ '+escapeText(item.seller_rating)+' · ':'Без оценок · ')+escapeText(item.seller_review_count||0)+' отзывов</small><strong>'+price+'</strong></div></article>';
    }).join("");
  }catch(error){targetGrid.innerHTML='<p class="listings-empty">Не удалось загрузить объявления. Попробуй обновить страницу.</p>';}
}
function applyCatalogTools(){
  if(!listingsGrid)return;
  const query=(document.querySelector("#listingSearch")?.value||"").trim().toLocaleLowerCase("ru");
  const sort=document.querySelector("#listingSort")?.value||"newest";
  const cards=[...listingsGrid.querySelectorAll(".listing-card")];
  cards.sort((left,right)=>{
    if(sort==="price-low")return Number(left.dataset.price)-Number(right.dataset.price);
    if(sort==="price-high")return Number(right.dataset.price)-Number(left.dataset.price);
    return 0;
  });
  cards.forEach(card=>{card.hidden=!!query&&!card.dataset.search.includes(query);listingsGrid.appendChild(card);});
  let empty=listingsGrid.querySelector(".catalog-no-results");
  if(!cards.some(card=>!card.hidden)){
    if(!empty){empty=document.createElement("p");empty.className="listings-empty catalog-no-results";empty.textContent="Ничего не найдено. Попробуй изменить запрос.";}
    listingsGrid.appendChild(empty);
  }else empty?.remove();
}
document.querySelector("#listingSearch")?.addEventListener("input",applyCatalogTools);
document.querySelector("#listingSort")?.addEventListener("change",applyCatalogTools);
document.querySelector("#refreshListings")?.addEventListener("click",()=>loadListings());
listingForm?.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!listingGameSelect.value){notify("Сначала выбери игру");openPicker("listingGameSelect");return;}
  if(!listingCategory.value){notify("Выбери категорию объявления");openPicker("listingCategory");return;}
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
    
  }catch(error){notify(error.message||"Не удалось опубликовать объявление");}
  finally{submit.disabled=false;submit.textContent="Опубликовать объявление";}
});

async function loadMyProfile(){
  const summary=document.querySelector("#profileSummary");
  const ordersBox=document.querySelector("#myOrders");
  if(!tg?.initData){summary.innerHTML='<p class="listings-empty">Открой OPTIMARKET через Telegram, чтобы увидеть профиль.</p>';return;}
  summary.innerHTML='<p class="listings-empty">Загружаем профиль…</p>';
  ordersBox.innerHTML='<p class="listings-empty">Загружаем сделки…</p>';
  const headers={"X-Telegram-Init-Data":tg.initData};
  try{
    const [profileResponse,ordersResponse]=await Promise.all([
      fetch("/api/me",{headers}),
      fetch("/api/orders",{headers})
    ]);
    const profile=await profileResponse.json();
    const orderData=await ordersResponse.json();
    if(!profileResponse.ok)throw new Error(profile.error||"Не удалось загрузить профиль");
    summary.innerHTML='<div class="profile-stats"><strong>'+(profile.user?.displayName||profile.user?.username||"Пользователь")+'</strong><span>★ '+(profile.rating??"—")+' · '+(profile.reviewCount||0)+' отзывов</span><span>Завершённых сделок: '+(profile.completedTrades||0)+'</span></div><div class="profile-tools"><button class="secondary-action" id="staffApplicationOpen" type="button">Подать заявку в администрацию</button><button class="primary-action" id="adminPanelOpen" type="button" hidden>Открыть админ-панель ↗</button></div>';
    const adminCheck=await fetch("/api/admin/me",{headers});
    if(adminCheck.ok){const adminData=await adminCheck.json();const adminButton=document.querySelector("#adminPanelOpen");if(adminButton){adminButton.hidden=false;adminButton.textContent="Открыть панель · "+adminData.admin.rank.replaceAll("_"," ")+" ↗";}}
    const items=orderData.orders||[];
    if(!items.length){ordersBox.innerHTML='<p class="listings-empty">Пока нет сделок.</p>';return;}
    const labels={awaiting_payment:"Ожидает оплаты",paid:"Оплачено · ожидает передачи",transferred:"Товар передан · идёт проверка",disputed:"Открыт спор",awaiting_payout:"72 часа истекли · ожидает подключения выплат",completed:"Завершена",refunded:"Возврат выполнен",cancelled:"Отменена"};
    ordersBox.innerHTML=items.map(order=>{
      const amount=(Number(order.amount_minor||0)/100).toLocaleString("ru-RU")+' ₽';
      const role=order.buyer_id===profile.user.id?"Покупатель":"Продавец";
      let action="";
      if(order.status==="paid"&&role==="Продавец")action='<button class="primary-action order-transfer" data-order="'+escapeText(order.id)+'" type="button">Товар передан</button>';
      if(order.status==="completed")action='<button class="secondary-action order-review" data-order="'+escapeText(order.id)+'" type="button">Оставить отзыв</button>';
      if(order.status==="transferred"&&role==="Покупатель"&&order.release_at&&Date.parse(order.release_at)>Date.now())action='<button class="secondary-action order-dispute" data-order="'+escapeText(order.id)+'" type="button">Открыть спор</button>';
      let timer="";
      if(order.status==="transferred"&&order.release_at){const left=Math.max(0,Date.parse(order.release_at)-Date.now());timer='<small>До окончания 72 часов: '+Math.floor(left/3600000)+' ч '+Math.floor((left%3600000)/60000)+' мин</small>';}
      return '<article class="listing-card order-card"><div class="listing-card-body"><span class="listing-category">'+role+'</span><h3>'+escapeText(order.listing_title||"Сделка")+'</h3><strong>'+amount+'</strong><small>'+escapeText(labels[order.status]||order.status)+'</small>'+timer+action+'</div></article>';
    }).join("");
  }catch(error){
    summary.innerHTML='<p class="listings-empty">'+escapeText(error.message||"Не удалось загрузить профиль")+'</p>';
    ordersBox.innerHTML='<p class="listings-empty">Не удалось загрузить сделки.</p>';
  }
}
document.querySelector("#refreshOrders")?.addEventListener("click",loadMyProfile);
document.querySelector("#myOrders")?.addEventListener("click",async event=>{
  const transfer=event.target.closest(".order-transfer");
  const dispute=event.target.closest(".order-dispute");
  const review=event.target.closest(".order-review");
  if(transfer){
    transfer.disabled=true;
    try{
      const response=await fetch("/api/orders/"+encodeURIComponent(transfer.dataset.order)+"/transfer",{method:"POST",headers:{"X-Telegram-Init-Data":tg.initData}});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Не удалось подтвердить передачу");
      notify("Передача отмечена. Таймер 72 часа запущен.");await loadMyProfile();
    }catch(error){notify(error.message||"Ошибка");transfer.disabled=false;}
  }
  if(review){
    const rating=Number(prompt("Оценка от 1 до 5:","5"));
    if(!Number.isInteger(rating)||rating<1||rating>5){notify("Укажи оценку от 1 до 5");return;}
    const comment=prompt("Комментарий (необязательно):")||"";
    review.disabled=true;
    try{
      const response=await fetch("/api/orders/"+encodeURIComponent(review.dataset.order)+"/reviews",{method:"POST",headers:{"content-type":"application/json","X-Telegram-Init-Data":tg.initData},body:JSON.stringify({rating,comment})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Не удалось оставить отзыв");
      notify("Спасибо за отзыв!");await loadMyProfile();
    }catch(error){notify(error.message||"Ошибка");review.disabled=false;}
  }
  if(dispute){
    const reason=prompt("Кратко укажи серьёзную причину спора:");
    if(!reason)return;
    const description=prompt("Опиши проблему (не отправляй пароли и коды):")||"";
    dispute.disabled=true;
    try{
      const response=await fetch("/api/orders/"+encodeURIComponent(dispute.dataset.order)+"/disputes",{method:"POST",headers:{"content-type":"application/json","X-Telegram-Init-Data":tg.initData},body:JSON.stringify({reason,description})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Не удалось открыть спор");
      notify("Спор открыт. Выплата приостановлена.");await loadMyProfile();
    }catch(error){notify(error.message||"Ошибка");dispute.disabled=false;}
  }
});
if(tg?.initDataUnsafe?.user){
  document.querySelectorAll("[data-provider='Telegram']").forEach(button=>button.textContent="Продолжить с Telegram");
}
loadListings();



// Keep the launch mark visible while the app initializes, with a safety timeout.
(function(){
  const splash=document.querySelector("#optiSplash");
  if(!splash)return;
  let finished=false;
  const started=Date.now();
  function finishOptiSplash(){
    if(finished)return;
    finished=true;
    const remaining=0;
    setTimeout(()=>{splash.classList.add("is-leaving");setTimeout(()=>splash.remove(),460);},remaining);
  }
  window.addEventListener("load",finishOptiSplash,{once:true});
  setTimeout(finishOptiSplash,15000);
})();


const adminPage=document.querySelector("#adminPage");
let adminSnapshot=null;
let activeAdminTab="overview";
const rankNames={OWNER:"OWNER",DEPUTY_OWNER:"DEPUTY OWNER",HEAD_ADMIN:"HEAD ADMIN",ADMIN:"ADMIN",MODERATOR:"MODERATOR",SUPPORT:"SUPPORT",TECH_ADMIN:"TECH ADMIN",JUNIOR_MODERATOR:"JUNIOR MODERATOR"};
function adminDate(value){if(!value)return"—";const date=new Date(value);return Number.isNaN(date.getTime())?"—":date.toLocaleString("ru-RU",{dateStyle:"medium",timeStyle:"short"});}
function openAdminPage(){if(!tg?.initData){notify("Открой OPTIMARKET через Telegram");return;}adminPage.hidden=false;document.body.style.overflow="hidden";requestAnimationFrame(()=>adminPage.classList.add("is-open"));loadAdminOverview();}
function closeAdminPage(){adminPage.classList.remove("is-open");setTimeout(()=>{adminPage.hidden=true;document.body.style.overflow="";},320);}
document.querySelector("#adminBack")?.addEventListener("click",closeAdminPage);
document.querySelector("#profileSummary")?.addEventListener("click",event=>{
 if(event.target.closest("#adminPanelOpen"))openAdminPage();
 if(event.target.closest("#staffApplicationOpen"))openStaffApplication();
});
function openStaffApplication(){
 const content=document.querySelector("#adminContent");
 adminPage.hidden=false;document.body.style.overflow="hidden";requestAnimationFrame(()=>adminPage.classList.add("is-open"));
 document.querySelector("#adminIdentity").innerHTML='<span class="admin-rank-badge">CANDIDATE</span><span>Заявка в команду OPTIMARKET</span>';
 document.querySelectorAll(".admin-tab").forEach(tab=>tab.classList.remove("active"));
 content.innerHTML='<section class="admin-card"><span class="admin-card-kicker">JOIN THE TEAM</span><h2>Заявка в администрацию</h2><p class="admin-muted">Расскажи, почему хочешь помогать OPTIMARKET и чем можешь быть полезен.</p><form id="staffApplicationForm" class="admin-form"><label>Почему хочешь вступить? <textarea name="motivation" minlength="30" maxlength="1200" required placeholder="Расскажи о своей мотивации (от 30 символов)"></textarea></label><label>Опыт и навыки <textarea name="experience" maxlength="800" placeholder="Модерация, поддержка, технические навыки…"></textarea></label><label>Доступность <input name="availability" maxlength="300" placeholder="Например: по вечерам, 1–2 часа"></label><button class="admin-action" type="submit">Отправить заявку</button></form></section>';
 document.querySelector("#staffApplicationForm")?.addEventListener("submit",submitStaffApplication);
}
async function submitStaffApplication(event){
 event.preventDefault();const form=event.currentTarget;const button=form.querySelector("button");button.disabled=true;button.textContent="Отправляем…";
 const payload=Object.fromEntries(new FormData(form).entries());
 try{const response=await fetch("/api/admin/applications",{method:"POST",headers:{"content-type":"application/json","X-Telegram-Init-Data":tg.initData},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok)throw new Error(result.error||"Не удалось отправить заявку");notify("Заявка отправлена!");closeAdminPage();}
 catch(error){notify(error.message||"Ошибка отправки");button.disabled=false;button.textContent="Отправить заявку";}
}
async function loadAdminOverview(){
 const content=document.querySelector("#adminContent");content.innerHTML='<p class="listings-empty">Загружаем защищённые данные…</p>';
 try{const response=await fetch("/api/admin/overview",{headers:{"X-Telegram-Init-Data":tg.initData}});const data=await response.json();if(!response.ok)throw new Error(data.error||"Нет доступа");adminSnapshot=data;
 const me=await fetch("/api/admin/me",{headers:{"X-Telegram-Init-Data":tg.initData}});const who=await me.json();if(!me.ok)throw new Error(who.error||"Нет доступа");
 document.querySelector("#adminIdentity").innerHTML='<span class="admin-rank-badge rank-'+who.admin.rank.toLowerCase()+'">'+escapeText(rankNames[who.admin.rank]||who.admin.rank)+'</span><span>OPTIMARKET ID: <b>'+escapeText(who.admin.optimarketId||"—")+'</b></span><span class="admin-status">● '+escapeText(who.admin.status)+'</span>';
 renderAdminTab(activeAdminTab);
 }catch(error){content.innerHTML='<section class="admin-card"><h2>Доступ не подтверждён</h2><p class="admin-muted">'+escapeText(error.message||"Проверь Telegram-сессию и права доступа.")+'</p></section>';}
}
function renderAdminTab(tab){
 activeAdminTab=tab;document.querySelectorAll(".admin-tab").forEach(button=>button.classList.toggle("active",button.dataset.adminTab===tab));
 const content=document.querySelector("#adminContent");if(!adminSnapshot){content.innerHTML='<p class="listings-empty">Нет данных.</p>';return;}
 const data=adminSnapshot;
 if(tab==="overview"){
 const active=data.staff.filter(x=>x.status==="active").length;
 content.innerHTML='<div class="admin-stat-grid"><article class="admin-stat"><span>СОТРУДНИКИ</span><strong>'+data.staff.length+'</strong><small>'+active+' активных</small></article><article class="admin-stat"><span>ЗАЯВКИ</span><strong>'+data.applications.length+'</strong><small>ожидают решения</small></article><article class="admin-stat"><span>СОБЫТИЯ</span><strong>'+data.securityEvents.length+'</strong><small>требуют проверки</small></article></div><section class="admin-card"><div class="admin-card-head"><div><span class="admin-card-kicker">PLATFORM STATUS</span><h2>Состояние платформы</h2></div><span class="admin-status">● ONLINE</span></div><div class="admin-control-row"><span>Технические работы</span><b>'+((data.controls.maintenance_mode||"off")==="on"?"ВКЛЮЧЕНЫ":"ВЫКЛЮЧЕНЫ")+'</b></div><div class="admin-control-row"><span>FREEZE ALL</span><b>'+((data.controls.freeze_all||"off")==="on"?"АКТИВЕН":"НЕ АКТИВЕН")+'</b></div><p class="admin-muted">Управление режимами появится после настройки 2FA.</p></section><section class="admin-card"><span class="admin-card-kicker">RECENT ACTIVITY</span><h2>Последние действия</h2>'+renderAudit(data.audit.slice(0,5))+'</section>';
 }else if(tab==="staff"){
 content.innerHTML='<section class="admin-card"><span class="admin-card-kicker">ADMIN TEAM</span><h2>Команда OPTIMARKET</h2>'+ (data.staff.length?data.staff.map(person=>'<div class="admin-person"><div class="admin-person-main"><strong>'+escapeText(person.display_name||person.username||person.user_id)+'</strong><small>'+escapeText(person.optimarket_id||"ID не назначен")+' · '+adminDate(person.appointed_at)+'</small></div><span class="admin-rank-badge rank-'+person.rank.toLowerCase()+'">'+escapeText(rankNames[person.rank]||person.rank)+'</span><i class="admin-person-state '+escapeText(person.status)+'">'+escapeText(person.status)+'</i></div>').join(""):'<p class="admin-muted">Состав команды пока пуст.</p>')+'</section>';
 }else if(tab==="applications"){
 content.innerHTML='<section class="admin-card"><span class="admin-card-kicker">RECRUITMENT</span><h2>Заявки на вступление</h2>'+ (data.applications.length?data.applications.map(app=>'<article class="admin-application"><div class="admin-person-main"><strong>'+escapeText(app.display_name||app.username||app.user_id)+'</strong><small>'+escapeText(app.optimarket_id||"ID не назначен")+' · '+adminDate(app.created_at)+'</small></div><p>'+escapeText(app.motivation)+'</p><small class="admin-muted">Опыт: '+escapeText(app.experience||"не указан")+'</small><small class="admin-muted">Доступность: '+escapeText(app.availability||"не указана")+'</small><span class="admin-lock-label">Рассмотрение будет доступно после настройки 2FA</span></article>').join(""):'<p class="admin-muted">Новых заявок нет.</p>')+'</section>';
 }else{
 content.innerHTML='<section class="admin-card"><span class="admin-card-kicker">ANTI-HACK</span><h2>Центр безопасности</h2>'+ (data.securityEvents.length?data.securityEvents.map(item=>'<article class="admin-event"><span class="admin-severity severity-'+item.severity.toLowerCase()+'">'+escapeText(item.severity)+'</span><strong>'+escapeText(item.event_type)+'</strong><small>'+adminDate(item.created_at)+'</small><p>'+escapeText(item.details_json||"")+'</p></article>').join(""):'<p class="admin-muted">Открытых событий безопасности нет.</p>')+'</section><section class="admin-card"><span class="admin-card-kicker">AUDIT TRAIL</span><h2>Журнал действий</h2>'+renderAudit(data.audit)+'</section>';
 }
}
function renderAudit(items){return items.length?items.map(item=>'<div class="admin-audit-row"><div><strong>'+escapeText(item.action)+'</strong><small>'+escapeText(item.actor_user_id||"system")+' · '+adminDate(item.created_at)+'</small></div><span class="admin-severity severity-'+String(item.severity||"INFO").toLowerCase()+'">'+escapeText(item.severity||"INFO")+'</span></div>').join(""):'<p class="admin-muted">Записей пока нет.</p>';}
document.querySelector(".admin-tabs")?.addEventListener("click",event=>{const button=event.target.closest("[data-admin-tab]");if(button)renderAdminTab(button.dataset.adminTab);});
