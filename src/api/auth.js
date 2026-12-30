/** @format */

const STORAGE_KEY = "blogify_user";

export function loginUser(login, password) {
  const cleanLogin = login.trim();

  if (cleanLogin === "admin" && password === "admin123") {
    const user = { username: "admin", role: "admin" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  }

  if (cleanLogin === "oddiyodam" && password === "oddiyodam123") {
    const user = { username: "oddiyodam", role: "user" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  }

  throw new Error("Login yoki parol noto‘g‘ri");
}

export function logoutUser() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAdmin() {
  const user = getCurrentUser();
  return Boolean(user && user.role === "admin");
}
