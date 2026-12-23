const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#050706");
tg?.setBackgroundColor?.("#050706");

const games=[
  {name:"ADOPT ME!",universeId:"383310974"},
  {name:"MURDER MYSTERY 2",universeId:"66654135"},
  {name:"GROW A GARDEN",universeId:"7436755782"},
  {name:"STEAL A BRAINROT",universeId:"7709344486"},
  {name:"STEAL AN EGG",universeId:"10563114921"},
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
    const request=fetch("https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds="+universeId+"&countPerUniverse=1&defaults=true&size=768x432&format=Png&isCircular=false")
      .then(response=>{if(!response.ok)throw new Error("Thumbnail request failed");return response.json()})
      .then(result=>result.data?.[0]?.thumbnails?.[0]?.imageUrl||null)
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

document.querySelector("#profileButton").addEventListener("click",()=>{
  notify(tg?.initDataUnsafe?.user?"Профиль Telegram подключён":"Профиль скоро появится");
});
