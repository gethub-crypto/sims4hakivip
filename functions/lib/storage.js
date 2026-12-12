import { getStore } from "@netlify/blobs";

const STORE_NAME = "users";

export async function loadUsersData() {
  const store = getStore(STORE_NAME);
  const data = await store.get("users_data", { type: "json" });
  return data ?? {};
}

export async function saveUsersData(data) {
  const store = getStore(STORE_NAME);
  await store.setJSON("users_data", data);
}

// Возвращает сохранённый язык пользователя или null
export async function getUserLang(userId) {
  const users = await loadUsersData();
  return users[String(userId)]?.language ?? null;
}

// Сохраняет язык пользователя (создаёт запись при необходимости)
export async function setUserLang(userId, lang) {
  const users = await loadUsersData();
  const key = String(userId);
  if (!users[key]) {
    users[key] = {
      username: "",
      subscription_start: null,
      subscription_end: null,
      active: false,
      language: lang,
    };
  } else {
    users[key].language = lang;
  }
  await saveUsersData(users);
}

export async function addSubscription(userId, username, days, language) {
  const users = await loadUsersData();
  const key = String(userId);
  const now = new Date();
  const end = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  // Сохраняем уже выбранный язык, если он есть
  const existingLang = users[key]?.language || language || "en";

  users[key] = {
    username,
    subscription_start: now.toISOString(),
    subscription_end: end.toISOString(),
    active: true,
    language: existingLang,
  };

  await saveUsersData(users);
  return end;
}

export async function isSubscriptionActive(userId) {
  const users = await loadUsersData();
  const user = users[String(userId)];
  if (!user || !user.active) return false;
  return new Date() < new Date(user.subscription_end);
}

export async function getSubscriptionDaysLeft(userId) {
  const users = await loadUsersData();
  const user = users[String(userId)];
  if (!user || !user.active) return 0;
  const end = new Date(user.subscription_end);
  const diff = end.getTime() - Date.now();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export async function getSubscriptionInfo(userId) {
  const users = await loadUsersData();
  return users[String(userId)] ?? null;
}
