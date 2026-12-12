import { bot } from "./lib/bot.js";
import { loadUsersData, saveUsersData } from "./lib/storage.js";
import { t } from "./lib/i18n.js";

export const handler = async () => {
  const users = await loadUsersData();
  const now = new Date();
  const expired = [];

  for (const [userId, user] of Object.entries(users)) {
    if (user.active && now > new Date(user.subscription_end)) {
      expired.push(Number(userId));
    }
  }

  if (expired.length === 0) return { statusCode: 200, body: "No expired" };

  for (const userId of expired) {
    const user = users[String(userId)];
    const lang = user.language || "en"; // fallback — английский
    const tr = t(lang);

    try {
      await bot.telegram.sendMessage(userId, tr.expired_notify);
    } catch (err) {
      console.error(`Не удалось уведомить ${userId}:`, err);
    }

    try {
      await bot.telegram.banChatMember(process.env.CHANNEL_ID, userId);
      await bot.telegram.unbanChatMember(process.env.CHANNEL_ID, userId);
    } catch (err) {
      console.error(`Ошибка кика ${userId}:`, err);
    }

    users[String(userId)].active = false;
  }

  await saveUsersData(users);
  return { statusCode: 200, body: `Processed ${expired.length} expired` };
};
