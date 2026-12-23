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

async function requireUser(request, env) {
  const tg = await telegramUser(request, env);
  if (!tg) return { error: json({ error: "Telegram authorization required" }, 401) };
  const id = "tg_" + String(tg.id);
  await env.DB.prepare(
    "INSERT INTO users (id, telegram_id, username, display_name) VALUES (?, ?, ?, ?) ON CONFLICT(telegram_id) DO UPDATE SET username=excluded.username, display_name=excluded.display_name"
  ).bind(id, String(tg.id), tg.username || null, [tg.first_name, tg.last_name].filter(Boolean).join(" ") || null).run();
  return { user: { ...tg, id } };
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
      let query = "SELECT l.id, l.category, l.game_slug, l.title, l.description, l.price_minor, l.currency, l.game_name, l.image_url, l.image_urls, l.created_at, u.username AS seller_username FROM listings l JOIN users u ON u.id=l.seller_id WHERE l.status='active'";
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
