const APP_URL = "https://optimarket-miniapp.optimarket.workers.dev/";
const GAME_CATEGORIES = {
roblox:["limited_item","game_item","design_service","coaching","robux","fastonate"],
fortnite:["official_gift","coaching","creative_service"],brawl:["coaching","creative_service"],genshin:["coaching","creative_service"],
minecraft:["server_items","server_resources","server_armor","server_tools","server_pets","building","maps","textures"],
standoff:["coaching","creative_service"],cs2:["steam_items","coaching","creative_service"],pubg:["coaching","creative_service"],
dota:["steam_items","coaching","creative_service"],freefire:["coaching","creative_service"],valorant:["official_gift","coaching"],
telegram:["collectible_gifts","creative_service"],gta6:["activation_key","digital_copy","physical_copy","guides"]
};
const ALLOWED_GAMES = new Set(Object.keys(GAME_CATEGORIES));

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

async function hmac(keyBytes, message) {
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}
function hex(bytes) { return [...bytes].map(b => b.toString(16).padStart(2, "0")).join(""); }

async function telegramUser(request, env) {
  const initData = request.headers.get("X-Telegram-Init-Data") || "";
  if (!initData || !env.TELEGRAM_BOT_TOKEN) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  if (!hash || !Number.isFinite(authDate) || Math.abs(Date.now() / 1000 - authDate) > 86400) return null;
  params.delete("hash");
  const check = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + "=" + v).join("\n");
  const secret = await hmac(new TextEncoder().encode("WebAppData"), env.TELEGRAM_BOT_TOKEN);
  const expected = hex(await hmac(secret, check));
  if (expected.length !== hash.length) return null;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) diff |= expected.charCodeAt(i) ^ hash.toLowerCase().charCodeAt(i);
  if (diff !== 0) return null;
  try {
    const user = JSON.parse(params.get("user") || "null");
    return user && user.id ? user : null;
  } catch { return null; }
}

function makeOptiId() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  const chars = [letters[Math.floor(Math.random()*26)], letters[Math.floor(Math.random()*26)],
    digits[Math.floor(Math.random()*10)], digits[Math.floor(Math.random()*10)],
    digits[Math.floor(Math.random()*10)], digits[Math.floor(Math.random()*10)]];
  for (let i=chars.length-1;i>0;i--) {
    const n = crypto.getRandomValues(new Uint32Array(1))[0] % (i+1);
    [chars[i],chars[n]]=[chars[n],chars[i]];
  }
  return chars.join("");
}
async function ensureOptiId(env, userId) {
  for (let attempt=0;attempt<12;attempt++) {
    const current=await env.DB.prepare("SELECT optimarket_id FROM users WHERE id=?").bind(userId).first();
    if (current?.optimarket_id) return current.optimarket_id;
    const candidate=makeOptiId();
    try {
      await env.DB.prepare("UPDATE users SET optimarket_id=? WHERE id=? AND optimarket_id IS NULL").bind(candidate,userId).run();
      const saved=await env.DB.prepare("SELECT optimarket_id FROM users WHERE id=?").bind(userId).first();
      if (saved?.optimarket_id) return saved.optimarket_id;
    } catch {}
  }
  throw new Error("Could not allocate OPTIMARKET ID");
}
async function requireUser(request, env) {
  const tg = await telegramUser(request, env);
  if (!tg) return { error: json({ error: "Telegram authorization required" }, 401) };
  const id = "tg_" + String(tg.id);
  await env.DB.prepare(
    "INSERT INTO users (id, telegram_id, username, display_name) VALUES (?, ?, ?, ?) ON CONFLICT(telegram_id) DO UPDATE SET username=excluded.username, display_name=excluded.display_name"
  ).bind(id, String(tg.id), tg.username || null, [tg.first_name, tg.last_name].filter(Boolean).join(" ") || null).run();
  const optimarketId=await ensureOptiId(env,id);
  await env.DB.prepare("INSERT OR IGNORE INTO auth_identities (id,user_id,provider,provider_subject,verified_at) VALUES (?,?,?,?,datetime('now'))")
    .bind(crypto.randomUUID(),id,"telegram",String(tg.id)).run();
  if (env.OWNER_TELEGRAM_ID && String(tg.id) === String(env.OWNER_TELEGRAM_ID)) {
    await env.DB.prepare("INSERT OR IGNORE INTO admin_staff (user_id,rank,status) VALUES (?,'OWNER','active')").bind(id).run();
  }
  return { user: { ...tg, id, optimarketId } };
}

async function requireAdmin(request, env) {
  const auth=await requireUser(request,env);
  if (auth.error) return auth;
  const staff=await env.DB.prepare("SELECT user_id,rank,status,permissions_json,appointed_at FROM admin_staff WHERE user_id=?").bind(auth.user.id).first();
  if (!staff) return { error: json({error:"Administrative access required"},403) };
  if (staff.status!=="active") return { error: json({error:"Administrative access is suspended or frozen"},423) };
  const controls=await env.DB.prepare("SELECT key,value FROM platform_controls WHERE key IN ('freeze_all','maintenance_mode')").all();
  const state=Object.fromEntries((controls.results||[]).map(row=>[row.key,row.value]));
  if (state.freeze_all==="on" && staff.rank!=="OWNER") return { error: json({error:"FREEZE ALL is active"},423) };
  const ip=request.headers.get("CF-Connecting-IP")||"unknown";
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ip));
  const ipHash=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
  await env.DB.prepare("INSERT INTO admin_ip_events (id,user_id,ip_hash) VALUES (?,?,?)").bind(crypto.randomUUID(),auth.user.id,ipHash).run();
  const recent=await env.DB.prepare("SELECT COUNT(DISTINCT ip_hash) AS count FROM admin_ip_events WHERE user_id=? AND observed_at>=datetime('now','-5 minutes')").bind(auth.user.id).first();
  if ((recent?.count||0)>=10) {
    await env.DB.prepare("UPDATE admin_staff SET status='frozen',suspension_reason='10 or more distinct IP addresses within 5 minutes',updated_at=datetime('now') WHERE user_id=? AND rank<>'OWNER'").bind(auth.user.id).run();
    await env.DB.prepare("UPDATE admin_sessions SET revoked_at=datetime('now'),revoke_reason='ANTI-HACK IP threshold' WHERE user_id=? AND revoked_at IS NULL").bind(auth.user.id).run();
    await env.DB.prepare("INSERT INTO admin_security_events (id,user_id,event_type,severity,details_json) VALUES (?,?,?,'CRITICAL',?)")
      .bind(crypto.randomUUID(),auth.user.id,"ADMIN_IP_THRESHOLD",JSON.stringify({distinctIps:recent.count,windowMinutes:5})).run();
    await env.DB.prepare("INSERT INTO admin_audit_log (id,actor_user_id,action,target_type,target_id,severity,details_json) VALUES (?,?,'ADMIN_AUTO_FROZEN','admin',?,'CRITICAL',?)")
      .bind(crypto.randomUUID(),auth.user.id,auth.user.id,JSON.stringify({reason:"10 distinct IP addresses in 5 minutes"})).run();
    return { error: json({error:"Аккаунт администратора временно заморожен системой безопасности"},423) };
  }
  return {user:auth.user,staff,state};
}

async function handleTelegramWebhook(request, env) {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const expected = env.TELEGRAM_WEBHOOK_SECRET;
  const received = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
  if (!expected || !received || received !== expected) return json({ error: "Unauthorized" }, 401);
  if (!env.TELEGRAM_BOT_TOKEN) return json({ error: "Bot token is not configured" }, 503);
  let update;
  try { update = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const channelPost = update.channel_post;
  if (channelPost?.chat?.type === "channel" && channelPost.text === "OPTIMARKET TEST") {
    const channelId = channelPost.chat.id;
    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: channelId,
        text: "OPTIMARKET: канал распознан!\\nID канала: " + channelId
      })
    });
    if (!response.ok) return json({ error: "Telegram channel confirmation failed" }, 502);
    return json({ ok: true, channelDetected: true });
  }
  const message = update.message;
  const chatId = message?.chat?.id;
  const text = message?.text || "";
  if (chatId && (text === "/start" || text.startsWith("/start "))) {
    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: "Добро пожаловать в OPTIMARKET! Открой маркетплейс по кнопке ниже.",
        reply_markup: { inline_keyboard: [[{ text: "Открыть OPTIMARKET", web_app: { url: APP_URL } }]] }
      })
    });
    if (!response.ok) return json({ error: "Telegram API request failed" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/loveline/me" && request.method === "GET") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      return json({ user: {
        id: auth.user.id,
        username: auth.user.username || null,
        first_name: auth.user.first_name || null,
        last_name: auth.user.last_name || null,
        telegram_id: String(auth.user.id).replace(/^tg_/, "")
      } });
    }
    if (url.pathname === "/api/admin/me" && request.method === "GET") {
      const auth=await requireAdmin(request,env); if(auth.error)return auth.error;
      return json({admin:{rank:auth.staff.rank,status:auth.staff.status,appointedAt:auth.staff.appointed_at,optimarketId:auth.user.optimarketId},controls:auth.state});
    }
    if (url.pathname === "/api/admin/overview" && request.method === "GET") {
      const auth=await requireAdmin(request,env); if(auth.error)return auth.error;
      const [staff,applications,events,audit]=await Promise.all([
        env.DB.prepare("SELECT s.user_id,s.rank,s.status,s.appointed_at,u.username,u.display_name,u.optimarket_id FROM admin_staff s JOIN users u ON u.id=s.user_id ORDER BY CASE s.rank WHEN 'OWNER' THEN 0 WHEN 'DEPUTY_OWNER' THEN 1 WHEN 'HEAD_ADMIN' THEN 2 WHEN 'ADMIN' THEN 3 WHEN 'MODERATOR' THEN 4 WHEN 'SUPPORT' THEN 5 WHEN 'TECH_ADMIN' THEN 6 ELSE 7 END").all(),
        env.DB.prepare("SELECT a.id,a.user_id,a.motivation,a.experience,a.availability,a.created_at,u.username,u.display_name,u.optimarket_id FROM staff_applications a JOIN users u ON u.id=a.user_id WHERE a.status='pending' ORDER BY a.created_at ASC LIMIT 50").all(),
        env.DB.prepare("SELECT id,event_type,severity,details_json,created_at FROM admin_security_events WHERE resolved_at IS NULL ORDER BY created_at DESC LIMIT 30").all(),
        env.DB.prepare("SELECT id,actor_user_id,action,target_type,target_id,severity,created_at FROM admin_audit_log ORDER BY created_at DESC LIMIT 50").all()
      ]);
      return json({staff:staff.results||[],applications:applications.results||[],securityEvents:events.results||[],audit:audit.results||[],controls:auth.state});
    }
    if (url.pathname === "/api/admin/controls" && request.method === "POST") {
      return json({error:"Критические действия будут открыты после внедрения и проверки 2FA"},503);
      const auth=await requireAdmin(request,env); if(auth.error)return auth.error;
      let body; try{body=await request.json();}catch{return json({error:"Invalid JSON"},400);}
      const key=body?.key, value=body?.enabled===true?"on":"off";
      if (!["maintenance_mode","freeze_all"].includes(key)) return json({error:"Unknown control"},400);
      if (key==="freeze_all" && auth.staff.rank!=="OWNER") return json({error:"Только OWNER может включать FREEZE ALL"},403);
      if (key==="maintenance_mode" && !["OWNER","DEPUTY_OWNER"].includes(auth.staff.rank)) return json({error:"Недостаточно прав"},403);
      await env.DB.prepare("INSERT INTO platform_controls(key,value,updated_by,updated_at) VALUES (?,?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=datetime('now')").bind(key,value,auth.user.id).run();
      await env.DB.prepare("INSERT INTO admin_audit_log(id,actor_user_id,action,target_type,target_id,severity,details_json) VALUES (?,?,?,?,?,'HIGH',?)")
        .bind(crypto.randomUUID(),auth.user.id,key.toUpperCase(), "platform",key,JSON.stringify({value})).run();
      if(key==="freeze_all" && value==="on") {
        await env.DB.prepare("UPDATE admin_sessions SET revoked_at=datetime('now'),revoke_reason='FREEZE ALL' WHERE revoked_at IS NULL").run();
      }
      return json({ok:true,key,value});
    }
    if (url.pathname === "/api/admin/staff" && request.method === "GET") {
      const auth=await requireAdmin(request,env); if(auth.error)return auth.error;
      const rows=await env.DB.prepare("SELECT s.user_id,s.rank,s.status,s.appointed_at,u.username,u.display_name,u.optimarket_id FROM admin_staff s JOIN users u ON u.id=s.user_id ORDER BY s.appointed_at DESC").all();
      return json({staff:rows.results||[]});
    }
    if (url.pathname === "/api/admin/applications" && request.method === "POST") {
      const auth=await requireUser(request,env); if(auth.error)return auth.error;
      let body;try{body=await request.json();}catch{return json({error:"Invalid JSON"},400);}
      const motivation=typeof body?.motivation==="string"?body.motivation.trim().slice(0,1200):"";
      const experience=typeof body?.experience==="string"?body.experience.trim().slice(0,800):"";
      const availability=typeof body?.availability==="string"?body.availability.trim().slice(0,300):"";
      if(motivation.length<30)return json({error:"Расскажи о мотивации подробнее (минимум 30 символов)"},400);
      const exists=await env.DB.prepare("SELECT id FROM staff_applications WHERE user_id=? AND status='pending'").bind(auth.user.id).first();
      if(exists)return json({error:"У тебя уже есть заявка на рассмотрении"},409);
      const id=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO staff_applications(id,user_id,motivation,experience,availability) VALUES (?,?,?,?,?)").bind(id,auth.user.id,motivation,experience,availability).run();
      return json({ok:true,id},201);
    }
    if (url.pathname.startsWith("/api/admin/applications/") && url.pathname.endsWith("/review") && request.method === "POST") {
      return json({error:"Рассмотрение заявок будет открыто после внедрения и проверки 2FA"},503);
      const auth=await requireAdmin(request,env);if(auth.error)return auth.error;
      if(!["OWNER","DEPUTY_OWNER"].includes(auth.staff.rank))return json({error:"Решения по заявкам принимают только OWNER и DEPUTY OWNER"},403);
      let body;try{body=await request.json();}catch{return json({error:"Invalid JSON"},400);}
      const id=decodeURIComponent(url.pathname.split("/")[4]||"");
      const status=body?.status;
      if(!["approved","rejected"].includes(status))return json({error:"Invalid application decision"},400);
      const app=await env.DB.prepare("SELECT user_id,status FROM staff_applications WHERE id=?").bind(id).first();
      if(!app||app.status!=="pending")return json({error:"Заявка не найдена или уже обработана"},404);
      const rank=status==="approved"?"JUNIOR_MODERATOR":null;
      await env.DB.prepare("UPDATE staff_applications SET status=?,reviewed_by=?,review_note=?,reviewed_at=datetime('now') WHERE id=? AND status='pending'").bind(status,auth.user.id,String(body.note||"").slice(0,500),id).run();
      if(rank) {
        await env.DB.prepare("INSERT OR IGNORE INTO admin_staff(user_id,rank,status,appointed_by) VALUES (?,?,'active',?)").bind(app.user_id,rank,auth.user.id).run();
        await env.DB.prepare("INSERT INTO admin_rank_history(id,target_user_id,actor_user_id,old_rank,new_rank,reason) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(),app.user_id,auth.user.id,null,rank,"Заявка в администрацию одобрена").run();
      }
      await env.DB.prepare("INSERT INTO admin_audit_log(id,actor_user_id,action,target_type,target_id,severity,details_json) VALUES (?,?,?,?,?,'HIGH',?)").bind(crypto.randomUUID(),auth.user.id,"STAFF_APPLICATION_"+status.toUpperCase(),"application",id,JSON.stringify({userId:app.user_id})).run();
      return json({ok:true,status,assignedRank:rank});
    }
    if (url.pathname.startsWith("/api/admin/users/") && url.pathname.endsWith("/rank") && request.method === "POST") {
      return json({error:"Изменение рангов будет открыто после внедрения и проверки 2FA"},503);
      const auth=await requireAdmin(request,env);if(auth.error)return auth.error;
      if(!["OWNER","DEPUTY_OWNER"].includes(auth.staff.rank))return json({error:"Недостаточно прав"},403);
      let body;try{body=await request.json();}catch{return json({error:"Invalid JSON"},400);}
      const targetId=decodeURIComponent(url.pathname.split("/")[4]||"");
      const next=body?.rank;
      const allowed=["DEPUTY_OWNER","HEAD_ADMIN","ADMIN","MODERATOR","SUPPORT","TECH_ADMIN","JUNIOR_MODERATOR"];
      if(!allowed.includes(next))return json({error:"Недопустимый ранг"},400);
      if(targetId===auth.user.id)return json({error:"Нельзя менять собственный ранг"},403);
      const target=await env.DB.prepare("SELECT rank,status FROM admin_staff WHERE user_id=?").bind(targetId).first();
      if(target?.rank==="OWNER")return json({error:"Ранг OWNER защищён"},403);
      if(next==="DEPUTY_OWNER"&&auth.staff.rank!=="OWNER")return json({error:"Назначить DEPUTY OWNER может только OWNER"},403);
      if(target?.rank==="DEPUTY_OWNER"&&auth.staff.rank!=="OWNER")return json({error:"Изменять ранг DEPUTY OWNER может только OWNER"},403);
      const levels={OWNER:0,DEPUTY_OWNER:1,HEAD_ADMIN:2,ADMIN:3,MODERATOR:4,SUPPORT:5,TECH_ADMIN:6,JUNIOR_MODERATOR:7};
      if(auth.staff.rank==="DEPUTY_OWNER" && levels[next]<=levels.DEPUTY_OWNER)return json({error:"Нельзя назначить ранг выше своих полномочий"},403);
      if(target && levels[target.rank]<=levels[auth.staff.rank])return json({error:"Нельзя менять ранг сотрудника равного или более высокого уровня"},403);
      const user=await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(targetId).first();
      if(!user)return json({error:"Пользователь не найден"},404);
      const previous=target?.rank||null;
      await env.DB.prepare("INSERT INTO admin_staff(user_id,rank,status,appointed_by) VALUES (?,?,'active',?) ON CONFLICT(user_id) DO UPDATE SET rank=excluded.rank,status='active',appointed_by=excluded.appointed_by,updated_at=datetime('now')").bind(targetId,next,auth.user.id).run();
      await env.DB.prepare("INSERT INTO admin_rank_history(id,target_user_id,actor_user_id,old_rank,new_rank,reason) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(),targetId,auth.user.id,previous,next,String(body.reason||"").slice(0,300)).run();
      await env.DB.prepare("INSERT INTO admin_audit_log(id,actor_user_id,action,target_type,target_id,severity,details_json) VALUES (?,?,?,?,?,'HIGH',?)").bind(crypto.randomUUID(),auth.user.id,"ADMIN_RANK_CHANGED","user",targetId,JSON.stringify({oldRank:previous,newRank:next})).run();
      return json({ok:true,oldRank:previous,newRank:next});
    }
    if (url.pathname === "/api/game-thumbnail" && request.method === "GET") {
      const universeId = url.searchParams.get("universeId") || "";
      if (!/^\\d{1,20}$/.test(universeId)) return json({ error: "Invalid universeId" }, 400);
      const thumb = await fetch("https://thumbnails.roblox.com/v1/games/icons?universeIds=" + universeId + "&returnPolicy=PlaceHolder&size=512x512&format=Png&isCircular=false");
      if (!thumb.ok) return json({ error: "Thumbnail provider unavailable" }, 502);
      const data = await thumb.json();
      return new Response(JSON.stringify({ imageUrl: data?.data?.[0]?.imageUrl || null }), {
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=3600" }
      });
    }
    if (url.pathname === "/api/health") {
      const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM listings").first();
      return json({ ok: true, service: "optimarket-api", database: "connected", listings: row?.count ?? 0 });
    }
    if (url.pathname === "/api/listings" && request.method === "GET") {
      const category = url.searchParams.get("category");
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 30, 1), 50);
      let query = "SELECT l.id, l.category, l.game_slug, l.title, l.description, l.price_minor, l.currency, l.game_name, l.image_url, l.image_urls, l.created_at, u.username AS seller_username, (SELECT ROUND(AVG(r.rating),2) FROM reviews r WHERE r.target_user_id=l.seller_id) AS seller_rating, (SELECT COUNT(*) FROM reviews r WHERE r.target_user_id=l.seller_id) AS seller_review_count FROM listings l JOIN users u ON u.id=l.seller_id WHERE l.status='active'";
      const values = [];
      const game = url.searchParams.get("game");
      if (game && ALLOWED_GAMES.has(game)) { query += " AND l.game_slug=?"; values.push(game); }
      if (category) { query += " AND l.category=?"; values.push(category); }
      query += " ORDER BY l.created_at DESC LIMIT ?";
      values.push(limit);
      const result = await env.DB.prepare(query).bind(...values).all();
      return json({ listings: result.results || [] });
    }
    if (url.pathname.startsWith("/api/listings/") && request.method === "GET") {
      const id = decodeURIComponent(url.pathname.slice("/api/listings/".length));
      const listing = await env.DB.prepare("SELECT l.*, u.username AS seller_username FROM listings l JOIN users u ON u.id=l.seller_id WHERE l.id=? AND l.status='active'").bind(id).first();
      return listing ? json({ listing }) : json({ error: "Listing not found" }, 404);
    }
    if (url.pathname === "/api/listings" && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      let body;
      try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      const { gameSlug, category, title, description = "", price, gameName = null, imageUrl = null, imageUrls = [] } = body || {};
      if (!ALLOWED_GAMES.has(gameSlug) || !GAME_CATEGORIES[gameSlug].includes(category)) return json({ error: "Unsupported game category" }, 400);
      if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 80) return json({ error: "Title must be 3–80 characters" }, 400);
      if (typeof description !== "string" || description.length > 1000) return json({ error: "Description is too long" }, 400);
      const amount = Number(price);
      if (!Number.isFinite(amount) || amount < 0 || amount > 1000000) return json({ error: "Invalid price" }, 400);
      if (imageUrl && (typeof imageUrl !== "string" || !imageUrl.startsWith("https://"))) return json({ error: "Image must use HTTPS" }, 400);
      if (!Array.isArray(imageUrls) || imageUrls.length > 10 || imageUrls.some(url => typeof url !== "string" || !url.startsWith("https://"))) return json({ error: "Up to 10 HTTPS image URLs are allowed" }, 400);
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO listings (id,seller_id,category,game_slug,title,description,price_minor,currency,game_name,image_url,image_urls) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, auth.user.id, category, gameSlug, title.trim(), description.trim(), Math.round(amount * 100), "RUB", typeof gameName === "string" ? gameName.slice(0,80) : null, imageUrl || (imageUrls[0] || null), JSON.stringify(imageUrls.length ? imageUrls : (imageUrl ? [imageUrl] : []))).run();
      return json({ ok: true, id }, 201);
    }

    if (url.pathname === "/api/me" && request.method === "GET") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      const userId = auth.user.id;
      const stats = await env.DB.prepare(
        "SELECT COUNT(*) AS review_count, ROUND(AVG(rating),2) AS rating FROM reviews WHERE target_user_id=?"
      ).bind(userId).first();
      const trades = await env.DB.prepare(
        "SELECT SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) AS completed, COUNT(*) AS total FROM orders WHERE buyer_id=? OR seller_id=?"
      ).bind(userId, userId).first();
      return json({ user: { id: userId, username: auth.user.username || null, displayName: [auth.user.first_name, auth.user.last_name].filter(Boolean).join(" ") }, rating: stats?.rating ?? null, reviewCount: stats?.review_count ?? 0, completedTrades: trades?.completed ?? 0, totalTrades: trades?.total ?? 0 });
    }
    if (url.pathname === "/api/orders" && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      let body;
      try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      if (!body?.listingId || typeof body.listingId !== "string") return json({ error: "listingId is required" }, 400);
      const listing = await env.DB.prepare("SELECT id,seller_id,price_minor,currency,status FROM listings WHERE id=?").bind(body.listingId).first();
      if (!listing || listing.status !== "active") return json({ error: "Объявление недоступно" }, 404);
      if (listing.seller_id === auth.user.id) return json({ error: "Нельзя купить собственное объявление" }, 400);
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO orders (id,listing_id,buyer_id,seller_id,amount_minor,currency,payment_status,status) VALUES (?,?,?,?,?,?,'pending','awaiting_payment')")
        .bind(id, listing.id, auth.user.id, listing.seller_id, listing.price_minor, listing.currency || "RUB").run();
      return json({ ok: true, orderId: id, status: "awaiting_payment", checkoutAvailable: false, message: "Приём платежей ещё не подключён. Деньги не списаны, продавец не может передать товар." }, 201);
    }
    if (url.pathname === "/api/orders" && request.method === "GET") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      const rows = await env.DB.prepare(
        "SELECT o.*, l.title AS listing_title, l.image_url, CASE WHEN o.buyer_id=? THEN su.username ELSE bu.username END AS other_username FROM orders o JOIN listings l ON l.id=o.listing_id JOIN users su ON su.id=o.seller_id JOIN users bu ON bu.id=o.buyer_id WHERE o.buyer_id=? OR o.seller_id=? ORDER BY o.created_at DESC LIMIT 50"
      ).bind(auth.user.id, auth.user.id, auth.user.id).all();
      const now = Date.now();
      const orders = [];
      for (const order of (rows.results || [])) {
        if (order.status === "transferred" && order.release_at && Date.parse(order.release_at) <= now) {
          await env.DB.prepare("UPDATE orders SET status='awaiting_payout', updated_at=datetime('now') WHERE id=? AND status='transferred' AND release_at<=?")
            .bind(order.id, new Date(now).toISOString()).run();
          order.status = "awaiting_payout";
        }
        orders.push(order);
      }
      return json({ orders });
    }
    if (url.pathname.startsWith("/api/orders/") && request.method === "GET") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      const id = decodeURIComponent(url.pathname.slice("/api/orders/".length));
      const order = await env.DB.prepare(
        "SELECT o.*, l.title AS listing_title, l.image_url FROM orders o JOIN listings l ON l.id=o.listing_id WHERE o.id=? AND (o.buyer_id=? OR o.seller_id=?)"
      ).bind(id, auth.user.id, auth.user.id).first();
      if (!order) return json({ error: "Order not found" }, 404);
      if (order.status === "transferred" && order.release_at && Date.parse(order.release_at) <= Date.now()) {
        await env.DB.prepare("UPDATE orders SET status='awaiting_payout', updated_at=datetime('now') WHERE id=? AND status='transferred'")
          .bind(id).run();
        order.status = "awaiting_payout";
      }
      const dispute = await env.DB.prepare("SELECT id,reason,description,status,created_at FROM disputes WHERE order_id=?").bind(id).first();
      return json({ order, dispute, paymentProviderConnected: false });
    }
    if (url.pathname.startsWith("/api/orders/") && url.pathname.endsWith("/transfer") && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      const id = decodeURIComponent(url.pathname.split("/")[3] || "");
      const order = await env.DB.prepare("SELECT id,seller_id,payment_status,status FROM orders WHERE id=?").bind(id).first();
      if (!order) return json({ error: "Order not found" }, 404);
      if (order.seller_id !== auth.user.id) return json({ error: "Только продавец может подтвердить передачу" }, 403);
      if (order.payment_status !== "paid" || order.status !== "paid") return json({ error: "Передача недоступна: подтверждённая оплата ещё не получена" }, 409);
      const transferAt = new Date();
      const releaseAt = new Date(transferAt.getTime() + 72 * 60 * 60 * 1000);
      await env.DB.prepare("UPDATE orders SET status='transferred',transfer_at=?,release_at=?,updated_at=datetime('now') WHERE id=? AND status='paid' AND payment_status='paid'")
        .bind(transferAt.toISOString(), releaseAt.toISOString(), id).run();
      return json({ ok: true, status: "transferred", transferAt: transferAt.toISOString(), releaseAt: releaseAt.toISOString(), timerHours: 72 });
    }
    if (url.pathname.startsWith("/api/orders/") && url.pathname.endsWith("/disputes") && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      let body;
      try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      const id = decodeURIComponent(url.pathname.split("/")[3] || "");
      const order = await env.DB.prepare("SELECT id,buyer_id,status,release_at FROM orders WHERE id=?").bind(id).first();
      if (!order) return json({ error: "Order not found" }, 404);
      if (order.buyer_id !== auth.user.id) return json({ error: "Спор может открыть только покупатель" }, 403);
      if (order.status !== "transferred" || !order.release_at) return json({ error: "Для этой сделки спор сейчас недоступен" }, 409);
      if (Date.now() > Date.parse(order.release_at)) return json({ error: "72 часа истекли. Открыть спор уже нельзя" }, 409);
      const reason = typeof body.reason === "string" ? body.reason.trim().slice(0,80) : "";
      const description = typeof body.description === "string" ? body.description.trim().slice(0,1500) : "";
      if (!reason) return json({ error: "Укажи причину спора" }, 400);
      const disputeId = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO disputes (id,order_id,opened_by,reason,description) VALUES (?,?,?,?,?)")
        .bind(disputeId, id, auth.user.id, reason, description).run();
      await env.DB.prepare("UPDATE orders SET status='disputed',updated_at=datetime('now') WHERE id=? AND status='transferred'")
        .bind(id).run();
      return json({ ok: true, disputeId, status: "disputed", payoutPaused: true }, 201);
    }
    if (url.pathname.startsWith("/api/orders/") && url.pathname.endsWith("/reviews") && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      let body;
      try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      const id = decodeURIComponent(url.pathname.split("/")[3] || "");
      const order = await env.DB.prepare("SELECT buyer_id,seller_id,status FROM orders WHERE id=?").bind(id).first();
      if (!order) return json({ error: "Order not found" }, 404);
      if (order.status !== "completed") return json({ error: "Отзыв можно оставить после завершения сделки" }, 409);
      const isBuyer = order.buyer_id === auth.user.id;
      const isSeller = order.seller_id === auth.user.id;
      if (!isBuyer && !isSeller) return json({ error: "Нет доступа к этой сделке" }, 403);
      const rating = Number(body.rating);
      const comment = typeof body.comment === "string" ? body.comment.trim().slice(0,500) : "";
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: "Оценка должна быть от 1 до 5" }, 400);
      const target = isBuyer ? order.seller_id : order.buyer_id;
      try {
        await env.DB.prepare("INSERT INTO reviews (id,order_id,reviewer_id,target_user_id,rating,comment) VALUES (?,?,?,?,?,?)")
          .bind(crypto.randomUUID(), id, auth.user.id, target, rating, comment).run();
      } catch {
        return json({ error: "Отзыв по этой сделке уже оставлен" }, 409);
      }
      return json({ ok: true });
    }
    if (url.pathname.startsWith("/api/users/") && url.pathname.endsWith("/profile") && request.method === "GET") {
      const userId = decodeURIComponent(url.pathname.split("/")[3] || "");
      const user = await env.DB.prepare("SELECT id,username,display_name,created_at FROM users WHERE id=?").bind(userId).first();
      if (!user) return json({ error: "User not found" }, 404);
      const rating = await env.DB.prepare("SELECT ROUND(AVG(rating),2) AS average,COUNT(*) AS count FROM reviews WHERE target_user_id=?").bind(userId).first();
      const trades = await env.DB.prepare("SELECT SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) AS completed,COUNT(*) AS total FROM orders WHERE buyer_id=? OR seller_id=?").bind(userId,userId).first();
      const recent = await env.DB.prepare("SELECT r.rating,r.comment,r.created_at,u.username AS reviewer_username FROM reviews r JOIN users u ON u.id=r.reviewer_id WHERE r.target_user_id=? ORDER BY r.created_at DESC LIMIT 20").bind(userId).all();
      return json({ user, rating: rating?.average ?? null, reviewCount: rating?.count ?? 0, completedTrades: trades?.completed ?? 0, totalTrades: trades?.total ?? 0, reviews: recent.results || [] });
    }
    if (url.pathname === "/api/favorites" && request.method === "POST") {
      const auth = await requireUser(request, env);
      if (auth.error) return auth.error;
      let body;
      try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      if (!body?.listingId) return json({ error: "listingId is required" }, 400);
      if (body.action === "remove") {
        await env.DB.prepare("DELETE FROM favorites WHERE user_id=? AND listing_id=?").bind(auth.user.id, body.listingId).run();
      } else {
        await env.DB.prepare("INSERT OR IGNORE INTO favorites (user_id,listing_id) SELECT ?,id FROM listings WHERE id=? AND status='active'").bind(auth.user.id, body.listingId).run();
      }
      return json({ ok: true });
    }
    if (url.pathname === "/telegram/webhook") return handleTelegramWebhook(request, env);
    if (url.pathname === "/api/" || url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    return env.ASSETS.fetch(request);
  }
};
