import { publicGet, apiFetch } from "./client";

export async function getWebsite() {
  const res = await publicGet("/website");
  return res.data;
}

export async function getNavigation() {
  const res = await publicGet("/navigation");
  return res.data;
}

export async function submitContact(payload) {
  return apiFetch("/public/contact", { method: "POST", body: payload });
}

export async function getProducts() {
  const res = await publicGet("/products");
  return res.data || [];
}

export async function getProduct(slug) {
  const res = await publicGet(`/products/${encodeURIComponent(slug)}`);
  return res.data;
}

export async function getPeople() {
  const res = await publicGet("/people");
  return res.data || [];
}
