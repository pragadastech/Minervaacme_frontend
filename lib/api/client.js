const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.status = status;
    this.payload = payload;
  }
}

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false) {
    const message =
      data?.error?.message || data?.detail || response.statusText || "Request failed";
    throw new ApiError(message, response.status, data);
  }
  return data;
}

export async function apiFetch(path, options = {}) {
  const { token, headers, body, ...rest } = options;
  const finalHeaders = {
    ...(body && !(body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
    ...headers,
  };
  if (token) finalHeaders.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: finalHeaders,
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    cache: rest.cache ?? "no-store",
  });
  return parseResponse(response);
}

export async function publicGet(path, init = {}) {
  return apiFetch(`/public${path}`, { ...init, method: "GET" });
}

export async function adminFetch(path, options = {}) {
  return apiFetch(`/admin${path}`, options);
}

export { API_URL };
