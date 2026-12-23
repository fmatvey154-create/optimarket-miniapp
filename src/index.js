const APP_URL = "https://optimarket-miniapp.optimarket.workers.dev/";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

async function handleTelegramWebhook(request, env) {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const expected = env.TELEGRAM_WEBHOOK_SECRET;
  const received = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
  if (!expected || !received || received !== expected) {
    return json({ error: "Unauthorized" }, 401);
  }

  if (!env.TELEGRAM_BOT_TOKEN) {
    return json({ error: "Bot token is not configured" }, 503);
  }

  let update;
  try {
    update = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const message = update.message;
  const chatId = message?.chat?.id;
  const text = message?.text || "";

  if (chatId && (text === "/start" || text.startsWith("/start "))) {
    const response = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "Добро пожаловать в OPTIMARKET! Открой маркетплейс по кнопке ниже.",
          reply_markup: {
            inline_keyboard: [[
              { text: "Открыть OPTIMARKET", web_app: { url: APP_URL } }
            ]]
          }
        })
      }
    );

    if (!response.ok) {
      return json({ error: "Telegram API request failed" }, 502);
    }
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return json({ ok: true, service: "optimarket-api" });
    }

    if (url.pathname === "/api/game-thumbnail") {
      const universeId = url.searchParams.get("universeId");
      if (!universeId || !/^\\d+$/.test(universeId)) {
        return json({ error: "Invalid universeId" }, 400);
      }
      try {
        const thumbnailUrl = new URL("https://thumbnails.roblox.com/v1/games/multiget/thumbnails");
        thumbnailUrl.searchParams.set("universeIds", universeId);
        thumbnailUrl.searchParams.set("countPerUniverse", "1");
        thumbnailUrl.searchParams.set("defaults", "true");
        thumbnailUrl.searchParams.set("size", "768x432");
        thumbnailUrl.searchParams.set("format", "Png");
        thumbnailUrl.searchParams.set("isCircular", "false");
        const response = await fetch(thumbnailUrl.toString(), {
          headers: { "accept": "application/json" },
          cf: { cacheTtl: 3600, cacheEverything: true }
        });
        if (!response.ok) return json({ error: "Roblox thumbnails unavailable" }, 502);
        const result = await response.json();
        const imageUrl = result.data?.[0]?.thumbnails?.find(item => item.state === "Completed")?.imageUrl
          || result.data?.[0]?.thumbnails?.[0]?.imageUrl
          || null;
        return new Response(JSON.stringify({ imageUrl }), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=3600"
          }
        });
      } catch {
        return json({ error: "Could not load Roblox thumbnail" }, 502);
      }
    }

    if (url.pathname === "/telegram/webhook") {
      return handleTelegramWebhook(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
