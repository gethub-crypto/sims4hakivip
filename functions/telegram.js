import { bot } from "./lib/bot.js";
import {
  addSubscription,
  isSubscriptionActive,
  getSubscriptionDaysLeft,
  getUserLang,
  setUserLang,
  getSubscriptionInfo,
} from "./lib/storage.js";
import { t, getLang, localeFor } from "./lib/i18n.js";

// Возвращает язык пользователя: сохранённый в БД или из Telegram
async function resolveLang(ctx) {
  const stored = await getUserLang(ctx.from.id);
  if (stored) return stored;
  return getLang(ctx.from.language_code);
}

// Форматирует ISO-дату в локаль пользователя
function fmtDate(iso, lang) {
  return new Date(iso).toLocaleDateString(localeFor(lang));
}

// ================== /start ==================
bot.start(async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  const userId = ctx.from.id;
  const days = process.env.SUBSCRIPTION_DAYS;
  const price = process.env.PRODUCT_PRICE;

  if (await isSubscriptionActive(userId)) {
    const daysLeft = await getSubscriptionDaysLeft(userId);
    await ctx.reply(tr.welcome_active(daysLeft), {
      reply_markup: {
        inline_keyboard: [
          [{ text: tr.btn_channel_link, callback_data: "get_channel_link" }],
          [{ text: tr.btn_status, callback_data: "subscription_status" }],
          [{ text: tr.btn_renew, callback_data: "send_invoice" }],
          [{ text: tr.lang_btn_ru, callback_data: "set_lang_ru" },
           { text: tr.lang_btn_en, callback_data: "set_lang_en" }],
        ],
      },
    });
  } else {
    await ctx.reply(tr.welcome_inactive(ctx.from.first_name, days, price), {
      reply_markup: {
        inline_keyboard: [
          [{ text: tr.btn_buy(price), callback_data: "send_invoice" }],
          [{ text: tr.lang_btn_ru, callback_data: "set_lang_ru" },
           { text: tr.lang_btn_en, callback_data: "set_lang_en" }],
        ],
      },
    });
  }
});

// ================== Выбор языка ==================
bot.command("language", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  await ctx.reply(tr.lang_choose, {
    reply_markup: {
      inline_keyboard: [
        [{ text: tr.lang_btn_ru, callback_data: "set_lang_ru" }],
        [{ text: tr.lang_btn_en, callback_data: "set_lang_en" }],
      ],
    },
  });
});

bot.action(/^set_lang_(ru|en)$/, async (ctx) => {
  const lang = ctx.match[1];
  await setUserLang(ctx.from.id, lang);
  const tr = t(lang);
  await ctx.answerCbQuery(tr.lang_changed);
  await ctx.reply(tr.lang_changed);
});

// ================== Ссылка на канал ==================
bot.action("get_channel_link", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);

  if (!(await isSubscriptionActive(ctx.from.id))) {
    await ctx.answerCbQuery(tr.no_active_sub);
    return;
  }

  try {
    const link = await bot.telegram.createChatInviteLink(process.env.CHANNEL_ID, {
      member_limit: 1,
    });
    await ctx.reply(tr.link_created(link.invite_link));
  } catch (err) {
    console.error("Ошибка создания ссылки:", err);
    await ctx.reply(tr.link_error);
  }
  await ctx.answerCbQuery();
});

// ================== Статус подписки ==================
bot.action("subscription_status", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  const userId = ctx.from.id;

  if (!(await isSubscriptionActive(userId))) {
    await ctx.answerCbQuery(tr.no_active_sub);
    return;
  }

  const info = await getSubscriptionInfo(userId);
  const start = fmtDate(info.subscription_start, lang);
  const end = fmtDate(info.subscription_end, lang);
  const daysLeft = await getSubscriptionDaysLeft(userId);

  await ctx.reply(
    `${tr.status_header}\n\n` +
      `${tr.status_active}\n` +
      `${tr.status_start}: ${start}\n` +
      `${tr.status_end}: ${end}\n` +
      `${tr.status_days_left}: ${daysLeft}\n\n` +
      `${tr.status_commands}\n` +
      `${tr.status_cmd_link}\n` +
      `${tr.status_cmd_status}\n` +
      `${tr.status_cmd_lang}`,
    {
      reply_markup: {
        inline_keyboard: [[{ text: tr.btn_get_link, callback_data: "get_channel_link" }]],
      },
    }
  );
  await ctx.answerCbQuery();
});

// ================== Инвойс ==================
bot.action("send_invoice", async (ctx) => {
  await sendInvoice(ctx);
  await ctx.answerCbQuery();
});

bot.command("buy", async (ctx) => {
  await sendInvoice(ctx);
});

async function sendInvoice(ctx) {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  const days = process.env.SUBSCRIPTION_DAYS;

  try {
    await ctx.telegram.sendInvoice(ctx.chat.id, {
      title: tr.invoice_title,
      description: tr.invoice_desc(days),
      payload: "channel_access_payload",
      provider_token: "", // для Stars пусто
      currency: "XTR",
      prices: [
        {
          label: tr.invoice_label(days),
          amount: Number(process.env.PRODUCT_PRICE),
        },
      ],
      start_parameter: "channel_access",
    });
  } catch (err) {
    console.error("Ошибка отправки инвойса:", err);
    await ctx.reply(tr.invoice_error);
  }
}

// ================== Оплата ==================
bot.on("pre_checkout_query", async (ctx) => {
  await ctx.answerPreCheckoutQuery(true);
});

bot.on("successful_payment", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  const userId = ctx.from.id;
  const username = ctx.from.username ?? ctx.from.first_name;
  const days = process.env.SUBSCRIPTION_DAYS;

  await addSubscription(userId, username, Number(days), lang);

  await ctx.reply(tr.payment_success_start);

  try {
    const link = await bot.telegram.createChatInviteLink(process.env.CHANNEL_ID, {
      member_limit: 1,
    });
    await ctx.reply(tr.payment_success(days, link.invite_link));
  } catch (err) {
    console.error("Ошибка создания ссылки после оплаты:", err);
    await ctx.reply(tr.payment_link_error);
  }
});

// ================== /status ==================
bot.command("status", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);
  const userId = ctx.from.id;

  if (await isSubscriptionActive(userId)) {
    const info = await getSubscriptionInfo(userId);
    const start = fmtDate(info.subscription_start, lang);
    const end = fmtDate(info.subscription_end, lang);
    const daysLeft = await getSubscriptionDaysLeft(userId);
    await ctx.reply(tr.status_full(start, end, daysLeft));
  } else {
    await ctx.reply(tr.no_active_short);
  }
});

// ================== /link ==================
bot.command("link", async (ctx) => {
  const lang = await resolveLang(ctx);
  const tr = t(lang);

  if (!(await isSubscriptionActive(ctx.from.id))) {
    await ctx.reply(tr.no_active_short);
    return;
  }

  try {
    const link = await bot.telegram.createChatInviteLink(process.env.CHANNEL_ID, {
      member_limit: 1,
    });
    await ctx.reply(tr.link_short(link.invite_link));
  } catch (err) {
    console.error("Ошибка /link:", err);
    await ctx.reply(tr.link_error_short);
  }
});

// ================== Netlify handler (ВЕРСИЯ 2) ==================
export default async function handler(req, context) {
  // 1. Проверка секретного токена (заголовки в v2 читаются через req.headers.get)
  const secret = req.headers.get("x-telegram-bot-api-secret-token");
  if (secret !== process.env.WEBHOOK_SECRET) {
    console.warn("Неверный секретный токен вебхука");
    return new Response("Forbidden", { status: 403 });
  }

  // 2. Парсинг тела запроса (в v2 используется req.json())
  let update;
  try {
    update = await req.json();
  } catch {
    return new Response("Bad Request", { status: 400 });
  }

  // 3. Передача в Telegraf
  try {
    await bot.handleUpdate(update);
  } catch (err) {
    console.error("Ошибка обработки update:", err);
  }

  // 4. Возврат успешного ответа
  return new Response("ok", { status: 200 });
}
