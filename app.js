const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#050706");
tg?.setBackgroundColor?.("#050706");

const games=[
  {name:"ADOPT ME!",placeId:"920587237"},
  {name:"MURDER MYSTERY 2",placeId:"142823291"},
  {name:"GROW A GARDEN",placeId:"126884695634066"},
  {name:"STEAL A BRAINROT",placeId:"109983668079237"},
  {name:"STEAL AN EGG",placeId:"107778070777162"},
  {name:"BLADE BALL",placeId:"13772394625"},
  {name:"BROOKHAVEN",placeId:"4924922222"}
];
const groupA=document.querySelector("#gameGroupA");
const groupB=document.querySelector("#gameGroupB");
const track=document.querySelector("#gamesTrack");
const toast=document.querySelector("#toast");
const iconCache=new Map();

function getGameIcon(placeId){
  if(!iconCache.has(placeId)){
    const request=fetch("https://thumbnails.roblox.com/v1/places/gameicons?placeIds="+placeId+"&size=512x512&format=Png&isCircular=false")
      .then(response=>{if(!response.ok)throw new Error("Thumbnail request failed");return response.json()})
      .then(result=>result.data?.[0]?.imageUrl||null)
      .catch(()=>null);
    iconCache.set(placeId,request);
  }
  return iconCache.get(placeId);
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
  getGameIcon(game.placeId).then(url=>{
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
