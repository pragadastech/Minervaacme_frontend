import { adminFetch, apiFetch } from "./client";

export async function login(email, password) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export async function refreshToken(refresh_token) {
  return apiFetch("/auth/refresh", {
    method: "POST",
    body: { refresh_token },
  });
}

export async function getMe(token) {
  return apiFetch("/auth/me", { token });
}

export async function getDashboard(token) {
  return adminFetch("/dashboard", { token });
}

export async function getSettings(token) {
  return adminFetch("/settings", { token });
}

export async function updateSettings(token, payload) {
  return adminFetch("/settings", { method: "PUT", token, body: payload });
}

export async function getLanding(token) {
  return adminFetch("/landing", { token });
}

export async function updateLanding(token, payload) {
  return adminFetch("/landing", { method: "PUT", token, body: payload });
}

export async function listMedia(token, params = {}) {
  const query = new URLSearchParams(params).toString();
  return adminFetch(`/media${query ? `?${query}` : ""}`, { token });
}

export async function uploadMedia(token, file, { alt_text, category } = {}) {
  const form = new FormData();
  form.append("file", file);
  if (alt_text) form.append("alt_text", alt_text);
  if (category) form.append("category", category);
  return adminFetch("/media/upload", { method: "POST", token, body: form });
}

export async function reorderPeople(token, orderedIds) {
  return adminFetch("/people/reorder", {
    method: "PUT",
    token,
    body: { ordered_ids: orderedIds },
  });
}
