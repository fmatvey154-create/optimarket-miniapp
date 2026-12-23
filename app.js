const tg=window.Telegram?.WebApp;
tg?.ready(); tg?.expand(); tg?.setHeaderColor?.("#050706"); tg?.setBackgroundColor?.("#050706");
const items=[
{id:1,name:"Премиальный игровой UI",type:"Дизайн",category:"design",price:"от 10 $",icon:"🖥️",tag:"Выбор"},
{id:2,name:"3D-модель питомца",type:"3D-модели",category:"3d",price:"от 8 $",icon:"🐉",tag:"3D"},
{id:3,name:"Иконка и обложка игры",type:"Дизайн",category:"design",price:"от 5 $",icon:"🎨",tag:"Арт"},
{id:4,name:"Скрипты для игрового проекта",type:"Разработка",category:"dev",price:"от 15 $",icon:"⌨️",tag:"Code"},
{id:5,name:"Анимация персонажа",type:"Анимация",category:"motion",price:"от 12 $",icon:"🕺",tag:"Motion"},
{id:6,name:"Модель предмета для игры",type:"3D-модели",category:"3d",price:"от 7 $",icon:"💎",tag:"3D"}
];
let category="all",favorites=new Set(),activeTab="home";
const $=s=>document.querySelector(s),products=$("#products"),toast=$("#toast"),search=$("#searchInput");
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2100)}
function render(){
 const q=search.value.trim().toLowerCase();
 const shown=items.filter(p=>(category==="all"||p.category===category)&&(activeTab!=="favorites"||favorites.has(p.id))&&(p.name+" "+p.type).toLowerCase().includes(q));
 products.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-tag">${p.tag}</span><span class="product-emoji">${p.icon}</span><button class="favorite-button ${favorites.has(p.id)?"active":""}" data-favorite="${p.id}" aria-label="В избранное">${favorites.has(p.id)?"♥":"♡"}</button></div><div class="product-info"><div class="product-type">${p.type}</div><div class="product-name">${p.name}</div><div class="product-bottom"><span class="product-price">${p.price}</span><button class="details-button" data-details="${p.id}">Подробнее ↗</button></div></div></article>`).join("");
 $("#productCount").textContent=String(shown.length).padStart(2,"0");
 $("#emptyState").hidden=shown.length>0;
 $("#favoriteCount").textContent=favorites.size; $("#favoriteCount").hidden=!favorites.size;
 $("#listingTitle").textContent=activeTab==="favorites"?"Твоё избранное":"Популярные предложения";
}
function setCategory(next){category=next;document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("active",b.dataset.category===category));render()}
function setTab(tab){
 activeTab=tab;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("selected",b.dataset.tab===tab));
 if(tab==="catalog")$("#catalogSection").scrollIntoView({behavior:"smooth",block:"start"});
 else if(tab==="favorites"){document.querySelector(".listings-section").scrollIntoView({behavior:"smooth",block:"start"});if(!favorites.size)notify("Пока нет избранных предложений")}
 else if(tab==="profile")notify(tg?.initDataUnsafe?.user?"Профиль Telegram подключён":"Профиль появится после авторизации в Telegram");
 else window.scrollTo({top:0,behavior:"smooth"});
 render();
}
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)setCategory(b.dataset.category)});
search.addEventListener("input",render);
products.addEventListener("click",e=>{
 const fav=e.target.closest("[data-favorite]");
 if(fav){const id=Number(fav.dataset.favorite);favorites.has(id)?favorites.delete(id):favorites.add(id);render();tg?.HapticFeedback?.selectionChanged?.();return}
 const detail=e.target.closest("[data-details]");
 if(detail){const p=items.find(x=>x.id===Number(detail.dataset.details));notify(p.name+" — демонстрационная карточка. Скоро появятся реальные объявления.")}
});
$("#exploreButton").addEventListener("click",()=>{$("#catalogSection").scrollIntoView({behavior:"smooth"});tg?.HapticFeedback?.impactOccurred?.("light")});
$("#creatorButton").addEventListener("click",()=>notify("Инструменты для продавцов добавим следующим этапом"));
$("#profileButton").addEventListener("click",()=>setTab("profile"));
document.querySelectorAll(".nav-item[data-tab]").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
render();