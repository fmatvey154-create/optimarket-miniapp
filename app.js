const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#050706");
tg?.setBackgroundColor?.("#050706");

const games=[
  {name:"ROBLOX",tag:"ИГРОВОЙ МАРКЕТ",tone:"roblox",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/30/a7/1f/30a71f9b-3ef2-0eee-77b0-fa164a1f4f5f/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",banner:"https://hypeabis.id/assets/content/Roblox_Copr_202508261628451756200525_crop.jpg",logoArt:false},
  {name:"FORTNITE",tag:"BATTLE ROYALE",tone:"fortnite",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/f5/8f/9bf58f21-c585-e524-03cb-097571b8bbdb/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",banner:"https://assets.nintendo.com/image/upload/c_fill%2Cw_1200/q_auto%3Abest/f_auto/dpr_2.0/ncom/fr_CA/games/switch/f/fortnite-switch/hero",logoArt:false},
  {name:"BRAWL STARS",tag:"АРЕНА И БОЙ",tone:"brawl",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/06/9c/ab/069cab4d-bf33-454f-8af6-bc53558924d7/AppIcon-0-0-1x_U007emarketing-0-0-0-6-0-85-220.png/512x512bb.jpg",banner:"https://prod.assets.earlygamecdn.com/images/Brawl-Stars-Codes_2025-12-05-084900_ttsw.jpg?transform=Banner+Webp",logoArt:false},
  {name:"GENSHIN IMPACT",tag:"ОТКРЫТЫЙ МИР",tone:"genshin",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/58/a4/6f/58a46f7f-3244-effe-1f45-d07360d5cd6c/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",banner:"https://fastcdn.hoyoverse.com/content-v2/hk4e/160135/955c15d941c59a310054b5b362cc8657_3903070371413693894.jpg",logoArt:false},
  {name:"MINECRAFT",tag:"ТВОРЧЕСТВО И ВЫЖИВАНИЕ",tone:"minecraft",icon:"https://is4-ssl.mzstatic.com/image/thumb/Purple123/v4/10/29/2f/10292fd0-d87a-6856-7523-f67fa8051df7/AppIcon-0-1x_U007emarketing-0-85-220-9.png/512x512bb.jpg",banner:"https://m9ucxvccuvc8ygly.public.blob.vercel-storage.com/games/minecraft-bedrock-server-hosting-1770734002030.webp",logoArt:false},
  {name:"STANDOFF 2",tag:"TACTICAL ACTION",tone:"standoff",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a2/9e/37/a29e3709-5546-bb08-4790-26f11cf37ecc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",banner:"https://i.ytimg.com/vi/qa7M9wm5ZfA/maxresdefault.jpg",logoArt:false},
  {name:"COUNTER-STRIKE 2",tag:"COMPETITIVE",tone:"cs2",icon:"https://www.crshr.fun/images/games/cs2.png",banner:"https://i.imgur.com/oxtATTN.jpeg?fb",logoArt:false},
  {name:"PUBG MOBILE",tag:"BATTLE ROYALE",tone:"pubg",icon:"https://i.pinimg.com/originals/8c/68/ae/8c68aeeb39d99f0219e6868e42a0b008.png",banner:"data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22700%22%20viewBox%3D%220%200%201600%20700%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23293b32%22%2F%3E%3Cstop%20offset%3D%22.52%22%20stop-color%3D%22%23111b18%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23070b0a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22glow%22%3E%3Cstop%20stop-color%3D%22%23a8c68c%22%20stop-opacity%3D%22.42%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a8c68c%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22gold%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23f8e6a8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c5a85c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22700%22%20fill%3D%22url(%23bg)%22%2F%3E%3Ccircle%20cx%3D%221150%22%20cy%3D%22250%22%20r%3D%22430%22%20fill%3D%22url(%23glow)%22%2F%3E%3Cpath%20d%3D%22M0%20510%20Q250%20390%20520%20500%20T1040%20470%20T1600%20430%20V700%20H0Z%22%20fill%3D%22%2317241d%22%2F%3E%3Cpath%20d%3D%22M0%20590%20Q330%20470%20650%20585%20T1260%20540%20T1600%20520%20V700%20H0Z%22%20fill%3D%22%230c1410%22%2F%3E%3Cpath%20d%3D%22M0%20640%20Q400%20560%20760%20635%20T1600%20600%20V700%20H0Z%22%20fill%3D%22%23080d0b%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23d7e5c4%22%20stroke-opacity%3D%22.16%22%3E%3Cpath%20d%3D%22M0%20170H1600M0%20530H1600%22%2F%3E%3Cpath%20d%3D%22M210%200V700M1390%200V700%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22800%22%20y%3D%22310%22%20text-anchor%3D%22middle%22%20fill%3D%22url(%23gold)%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%22118%22%20font-weight%3D%22900%22%20letter-spacing%3D%228%22%3EPUBG%3C%2Ftext%3E%3Ctext%20x%3D%22800%22%20y%3D%22410%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f3f1e8%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2272%22%20font-weight%3D%22800%22%20letter-spacing%3D%2225%22%3EMOBILE%3C%2Ftext%3E%3Ctext%20x%3D%22800%22%20y%3D%22485%22%20text-anchor%3D%22middle%22%20fill%3D%22%23c6d1bd%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2225%22%20letter-spacing%3D%2212%22%3EBATTLE%20ROYALE%3C%2Ftext%3E%3C%2Fsvg%3E",logoArt:false},
  {name:"DOTA 2",tag:"STRATEGY",tone:"dota",icon:"https://cdn.patchbot.io/images/games/dota_2_sm.png",banner:"https://gfn.ru/media/images/wide_art_image-dota-2-419c8f8b.original.jpg",logoArt:false},
  {name:"FREE FIRE",tag:"BATTLE IN STYLE",tone:"freefire",icon:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/bf/97/dcbf97dc-5ddd-b7ff-7412-6a90acec45be/AppIcon-1724779650-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg",banner:"https://i.pinimg.com/736x/30/91/2d/30912d321db2ef4e237e3d9417aec1ed.jpg",logoArt:false},
  {name:"VALORANT",tag:"TACTICAL SHOOTER",tone:"valorant",icon:"https://overpowered-prod.s3.us-east-2.amazonaws.com/logos/logovalorant.png",banner:"https://ss.sport-express.ru/userfiles/materials/218/2187795/1180x665.jpg",logoArt:false},
  {name:"GRAND THEFT AUTO VI",tag:"COMING TO CONSOLE",tone:"gta6",icon:"https://images.ladbible.com/resize?fit=contain&gravity=auto&quality=70&type=webp&url=https%3A%2F%2Fimages.ladbiblegroup.com%2Fv3%2Fassets%2Fbltb5d92757ac1ee045%2Fblt85290f48382b5b53%2F690dd15c566f85bbe1318079%2Fgta_6_delay_reason_.png%3Fcrop%3D675%2C675%2Cx246%2Cy0&width=1024",banner:"https://ru2-files.vgtimes.ru/gallery/main/153185/7936254216_jason_lucia_03_with_logos_landscape.webp",logoArt:false},
  {name:"CHATGPT",tag:"AI И ИНСТРУМЕНТЫ",tone:"chatgpt",icon:"https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v15/icons/openai.svg",banner:"https://us1.discourse-cdn.com/openai1/optimized/4X/8/1/9/819712bb3944e47db57015afabbf8d8816fcd9b7_2_1024x576.jpeg",logoArt:false},
  {name:"CLAUDE",tag:"AI И ИНСТРУМЕНТЫ",tone:"claude",icon:"https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v15/icons/claude.svg",banner:"https://gnnhd.tv/_next/image?q=75&url=https%3A%2F%2Fgnnhd.tv%3A8000%2Fmedia%2F161000%2FSTKB364_CLAUDE_D.jpg&w=1920",logoArt:false},
  {name:"МАТРЕШКА РП",tag:"РОЛЕВАЯ ИГРА",tone:"matreshka",icon:"https://fastly.mwm-storage.mwmcdn.com/raw_files/aabbc87b-a983-45b6-a6c5-7d5e19e6b429?format=webp&height=640",banner:"https://i.ytimg.com/vi/KLrRksqotSs/maxresdefault.jpg",logoArt:false},
  {name:"BLACK RUSSIA",tag:"РОЛЕВАЯ ИГРА",tone:"blackrussia",icon:"https://images.igdb.com/igdb/image/upload/t_720p/co8w58.jpg",banner:"https://images.igdb.com/igdb/image/upload/t_720p/co8w58.jpg",logoArt:false},
  {name:"TELEGRAM",tag:"СООБЩЕСТВА И СЕРВИСЫ",tone:"telegram",icon:"https://telegram.org/img/t_logo.png",banner:"https://telegram.org/img/t_logo.png",logoArt:true}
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
  const artwork=document.createElement("img");artwork.src=game.banner;artwork.alt="";artwork.loading="lazy";if(game.logoArt)artwork.classList.add("logo-art");artwork.addEventListener("load",()=>artwork.classList.add("loaded"));artwork.addEventListener("error",()=>{if(!artwork.dataset.fallbackUsed&&game.icon&&game.icon!==game.banner){artwork.dataset.fallbackUsed="1";artwork.src=game.icon;}else{artwork.style.display="none";card.classList.add("banner-failed");}});card.appendChild(artwork);
  if(game.tone==="chatgpt"){
    const logo=document.createElement("img");
    logo.className="game-brand-logo game-brand-logo-chatgpt";
    logo.src=game.icon;
    logo.alt="ChatGPT";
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
  categoryBanner.onerror=()=>{categoryBanner.onerror=null;categoryBanner.src=makeFallbackBanner(gameNames[section]||section.toUpperCase());};
  if(artwork?.banner){
    categoryBanner.hidden=false;
    categoryBanner.src=artwork.banner;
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
const categories={"chatgpt":[["account","Аккаунты и доступ"],["subscription","Подписки и услуги"],["service","Услуги"]],"claude":[["account","Аккаунты и доступ"],["subscription","Подписки и услуги"],["service","Услуги"]],"matreshka":[["account","Аккаунты"],["currency","Игровая валюта"],["items","Предметы"],["boost","Услуги и бусты"]],"blackrussia":[["account","Аккаунты"],["currency","Игровая валюта"],["items","Предметы"],["boost","Услуги и бусты"]],"roblox":[["robux","Robux и пополнение"],["limited_item","Limited-предметы"],["game_item","Предметы плейсов"],["boost","Буст и прокачка"],["coaching","Обучение и помощь"],["design_service","Дизайн и создание контента"],["creative_service","Услуги"],["subscription","Подписки и доступные официальные предложения"]],"fortnite":[["game_currency","V-Bucks и официальное пополнение"],["official_gift","Официальные подарки"],["game_item","Игровые предметы"],["boost","Тренировки и буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"brawl":[["game_currency","Самоцветы и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст и прокачка навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"genshin":[["game_currency","Кристаллы и официальное пополнение"],["game_item","Игровые материалы и предметы"],["boost","Помощь с прокачкой"],["coaching","Обучение и гайды"],["creative_service","Творческие услуги"]],"minecraft":[["server_items","Игровые предметы"],["server_resources","Ресурсы"],["server_armor","Броня"],["server_tools","Инструменты"],["server_pets","Питомцы"],["building","Строительство"],["maps","Карты и миры"],["textures","Текстуры и оформление"],["server_currency","Валюта серверов"],["server_boost","Услуги и помощь на серверах"]],"standoff":[["game_currency","Gold и официальное пополнение"],["game_item","Предметы и скины"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"cs2":[["steam_items","Предметы Steam с разрешённым обменом"],["game_item","Скины и предметы"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"pubg":[["game_currency","UC и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст навыков"],["coaching","Обучение и тренировки"],["creative_service","Творческие услуги"]],"dota":[["steam_items","Предметы Steam с разрешённым обменом"],["game_item","Скины и предметы"],["boost","Буст навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"freefire":[["game_currency","Алмазы и официальное пополнение"],["game_item","Игровые предметы"],["boost","Буст навыков"],["coaching","Обучение и помощь"],["creative_service","Творческие услуги"]],"valorant":[["game_currency","VP и официальное пополнение"],["official_gift","Официальные подарки"],["game_item","Предметы и косметика"],["boost","Тренировки и буст навыков"],["coaching","Обучение и тренировки"]],"telegram":[["collectible_gifts","Коллекционные подарки с официальной передачей"],["game_currency","Stars и официальное пополнение"],["creative_service","Дизайн и оформление"]],"gta6":[["activation_key","Ключи активации"],["digital_copy","Цифровые версии"],["physical_copy","Физические копии"],["guides","Гайды и услуги"]]};
function syncGameField(){const needsGame=listingGameSelect?.value==='minecraft' && ['server_items','server_resources','server_armor','server_tools','server_pets'].includes(listingCategory?.value);if(listingGameField)listingGameField.hidden=!needsGame;const gameInput=document.querySelector('#listingGame');if(gameInput){gameInput.required=needsGame;if(!needsGame)gameInput.value='';}}
function populateListingCategories(){const items=categories[listingGameSelect?.value||'']||[];listingCategory.innerHTML=items.length?'<option value="">Выбери категорию</option>'+items.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join(''):'<option value="">Сначала выбери игру</option>';listingCategory.disabled=!items.length;syncGameField();}
listingGameSelect?.addEventListener('change',populateListingCategories);listingCategory?.addEventListener('change',syncGameField);populateListingCategories();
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
    const remaining=Math.max(0,650-(Date.now()-started));
    setTimeout(()=>{splash.classList.add("is-leaving");setTimeout(()=>splash.remove(),460);},remaining);
  }
  window.addEventListener("load",finishOptiSplash,{once:true});
  setTimeout(finishOptiSplash,3200);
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
