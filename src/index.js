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

    if (url.pathname === "/telegram/webhook") {
      return handleTelegramWebhook(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
