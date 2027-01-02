(() => {
  const tg = window.Telegram?.WebApp;
  const $ = (s) => document.querySelector(s);
  const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400); };
  if (tg) { tg.ready(); tg.expand(); try { tg.setHeaderColor("#ffffff"); tg.setBackgroundColor("#ffffff"); } catch {} }
  const panels = {discover:$("#discoverPanel"),likes:$("#likesPanel"),chats:$("#chatsPanel"),profile:$("#profilePanel")};
  function showTab(name) {
    Object.entries(panels).forEach(([key,el])=>el.hidden=key!==name);
    document.querySelectorAll(".dock-item").forEach(btn=>{const active=btn.dataset.tab===name;btn.classList.toggle("active",active);if(active)btn.setAttribute("aria-current","page");else btn.removeAttribute("aria-current");});
  }
  document.querySelectorAll(".dock-item").forEach(btn=>btn.addEventListener("click",()=>showTab(btn.dataset.tab)));
  $("#profileShortcut").addEventListener("click",()=>showTab("profile"));
  $("#completeProfile").addEventListener("click",()=>showTab("profile"));
  $("#filterButton").addEventListener("click",()=>toast("Фильтры появятся вместе с лентой знакомств."));
  $("#peopleSearch").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.currentTarget.value.trim())toast("Поиск откроется после запуска ленты.");});
  const initData = tg?.initData || "";
  async function authenticate() {
    if (!initData) { toast("Открой LOVELINE через Telegram-бота для входа."); return; }
    const button=$("#loginButton");button.disabled=true;button.textContent="Подключаем Telegram…";
    try {
      const response=await fetch("/api/loveline/me",{headers:{"X-Telegram-Init-Data":initData}});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Не удалось войти");
      const user=data.user||{};
      const name=[user.first_name,user.last_name].filter(Boolean).join(" ")||user.username||"Пользователь";
      $("#profileName").textContent=name;
      $("#profileHandle").textContent=user.username?"@"+user.username:"Аккаунт Telegram подключён";
      $("#profileNote").textContent="Ты вошёл через Telegram. Пароль и код подтверждения не передавались LOVELINE.";
      const initial=(name.trim()[0]||"L").toUpperCase();
      $("#profileAvatar").textContent=initial;$("#avatarInitial").textContent=initial;
      button.textContent="Telegram подключён ✓";button.classList.add("connected");
      toast("Добро пожаловать в LOVELINE!");
    } catch(error) {
      toast(error.message||"Ошибка авторизации");button.disabled=false;button.innerHTML='Продолжить с Telegram <span>↗</span>';
    }
  }
  $("#loginButton").addEventListener("click",authenticate);
  if(initData) authenticate();
  else if(tg?.initDataUnsafe?.user) { const user=tg.initDataUnsafe.user; const name=[user.first_name,user.last_name].filter(Boolean).join(" ")||user.username||"Пользователь"; $("#avatarInitial").textContent=(name[0]||"L").toUpperCase(); }
})();