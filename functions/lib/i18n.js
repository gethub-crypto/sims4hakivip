// Единый словарь переводов. Чтобы добавить новый язык — допишите ключ.
export const translations = {
  ru: {
    lang_name: "🇷🇺 Русский",

    welcome_active: (days) =>
      `🎉 Ваша подписка активна!\n⏳ Осталось дней: ${days}\n\nВыберите действие:`,
    welcome_inactive: (name, days, price) =>
      `Привет, ${name}! 👋\n\n` +
      `🔒 Доступ в закрытый канал с эксклюзивным контентом!\n\n` +
      `📅 Подписка: ${days} дней\n` +
      `💰 Цена: ${price} ⭐️\n` +
      `🔗 Одноразовая ссылка-приглашение\n` +
      `🔄 Без автопродления\n\n` +
      `Нажмите кнопку ниже, чтобы оплатить:`,

    btn_channel_link: "🔗 Получить ссылку на канал",
    btn_status: "📊 Статус подписки",
    btn_renew: "💎 Продлить подписку",
    btn_buy: (price) => `💎 Купить доступ за ${price} ⭐️`,
    btn_get_link: "🔗 Получить ссылку",

    no_active_sub: "❌ Нет активной подписки. Используйте /start.",
    no_active_sub_long: "❌ Подписка неактивна. Используйте /start.",

    link_created: (link) =>
      `🔗 Ваша ссылка на канал:\n${link}\n\n` +
      `⚠️ Ссылка одноразовая! Не передавайте её никому.\n` +
      `Если ссылка не работает, используйте /link.`,
    link_error: "❌ Ошибка создания ссылки. Попробуйте позже или /link.",

    status_header: "📊 Статус подписки:",
    status_active: "✅ Активна",
    status_start: "📅 Начало",
    status_end: "📅 Конец",
    status_days_left: "⏳ Осталось дней",
    status_commands: "Команды:",
    status_cmd_link: "/link — получить ссылку",
    status_cmd_status: "/status — статус",
    status_cmd_lang: "/language — язык",

    invoice_title: "Доступ в приватный канал",
    invoice_desc: (days) => `${days}-дневная подписка. Эксклюзивный контент.`,
    invoice_label: (days) => `${days}-дневная подписка`,
    invoice_error: "❌ Ошибка создания счёта. Попробуйте позже.",

    payment_success_start: "✅ Оплата прошла! Генерирую ссылку...",
    payment_success: (days, link) =>
      `🎉 Поздравляем! Доступ на ${days} дней!\n\n` +
      `🔗 Ваша персональная ссылка:\n${link}\n\n` +
      `⚠️ Одноразовая! Не делитесь ею.\n` +
      `Если перестанет работать — /link\n\n` +
      `📊 Статус: /status`,
    payment_link_error:
      "❌ Ошибка создания ссылки. Подписка активна!\n" +
      "Используйте /link, чтобы получить ссылку.",

    status_full: (start, end, days) =>
      `✅ Подписка активна\n\n` +
      `📅 Начало: ${start}\n` +
      `📅 Конец: ${end}\n` +
      `⏳ Осталось: ${days}\n\n` +
      `🔗 /link — ссылка\n💎 /buy — продлить\n🌐 /language — язык`,

    no_active_short: "❌ Нет активной подписки. Используйте /start.",
    link_short: (link) =>
      `🔗 Ваша ссылка:\n${link}\n\n⚠️ Одноразовая!`,
    link_error_short: "❌ Ошибка создания ссылки. Попробуйте позже.",

    expired_notify:
      "⚠️ Ваша подписка истекла.\n\n" +
      "Доступ к каналу отозван.\n" +
      "Используйте /start для продления.",

    lang_choose: "🌐 Выберите язык / Choose language:",
    lang_changed: "✅ Язык изменён на русский",
    lang_btn_ru: "🇷🇺 Русский",
    lang_btn_en: "🇬🇧 English",
  },

  en: {
    lang_name: "🇬🇧 English",

    welcome_active: (days) =>
      `🎉 Your subscription is active!\n⏳ Days remaining: ${days}\n\nChoose an action:`,
    welcome_inactive: (name, days, price) =>
      `Hello, ${name}! 👋\n\n` +
      `🔒 Get access to a private channel with exclusive content!\n\n` +
      `📅 Subscription: ${days} days\n` +
      `💰 Price: ${price} ⭐️\n` +
      `🔗 One-time invite link\n` +
      `🔄 No auto-renewal\n\n` +
      `Click the button below to pay:`,

    btn_channel_link: "🔗 Get Channel Link",
    btn_status: "📊 Subscription Status",
    btn_renew: "💎 Renew Subscription",
    btn_buy: (price) => `💎 Buy Access for ${price} ⭐️`,
    btn_get_link: "🔗 Get Link",

    no_active_sub: "❌ No active subscription. Use /start.",
    no_active_sub_long: "❌ Subscription is inactive. Use /start.",

    link_created: (link) =>
      `🔗 Your channel invite link:\n${link}\n\n` +
      `⚠️ This link is single-use! Do not share it with anyone.\n` +
      `If the link doesn't work, use /link.`,
    link_error: "❌ Error creating link. Try again later or use /link.",

    status_header: "📊 Subscription Status:",
    status_active: "✅ Active",
    status_start: "📅 Start",
    status_end: "📅 End",
    status_days_left: "⏳ Days remaining",
    status_commands: "Commands:",
    status_cmd_link: "/link — get channel invite link",
    status_cmd_status: "/status — view this status",
    status_cmd_lang: "/language — change language",

    invoice_title: "Private Channel Access",
    invoice_desc: (days) => `${days}-day subscription. Access to exclusive content.`,
    invoice_label: (days) => `${days}-day subscription`,
    invoice_error: "❌ Error creating invoice. Please try again later.",

    payment_success_start: "✅ Payment successful! Generating your invite link...",
    payment_success: (days, link) =>
      `🎉 Congratulations! You now have access for ${days} days!\n\n` +
      `🔗 Your personal invite link:\n${link}\n\n` +
      `⚠️ This link is single-use! Do not share it with anyone.\n` +
      `If it stops working, use /link\n\n` +
      `📊 Check status: /status`,
    payment_link_error:
      "❌ Error creating invite link.\n" +
      "Don't worry, your subscription is active!\n" +
      "Use /link to get your invite link.",

    status_full: (start, end, days) =>
      `✅ Your subscription is active\n\n` +
      `📅 Start: ${start}\n` +
      `📅 End: ${end}\n` +
      `⏳ Days remaining: ${days}\n\n` +
      `🔗 /link — get link\n💎 /buy — renew\n🌐 /language — language`,

    no_active_short: "❌ You don't have an active subscription. Use /start.",
    link_short: (link) =>
      `🔗 Your channel invite link:\n${link}\n\n⚠️ Single-use link! Do not share with anyone.`,
    link_error_short: "❌ Error creating link. Try again later.",

    expired_notify:
      "⚠️ Your channel subscription has expired.\n\n" +
      "Access to the channel has been revoked.\n" +
      "Use /start to renew.",

    lang_choose: "🌐 Choose language / Выберите язык:",
    lang_changed: "✅ Language changed to English",
    lang_btn_ru: "🇷🇺 Русский",
    lang_btn_en: "🇬🇧 English",
  },
};

// Определяем язык по коду Telegram (ru → русский, остальное → английский)
export function getLang(userLangCode) {
  if (!userLangCode) return "en";
  const lc = userLangCode.toLowerCase().split("-")[0];
  return lc === "ru" ? "ru" : "en";
}

// Возвращает словарь для языка
export function t(lang) {
  return translations[lang] || translations.en;
}

// Локаль для форматирования дат
export function localeFor(lang) {
  return lang === "ru" ? "ru-RU" : "en-US";
}
