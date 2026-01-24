const BASE_URL = "https://django-task-manager-api.onrender.com/api";

export async function apiRequest(endpoint, method = "GET", body = null, token = null) {
  const headers = {};

  if (body) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Token ${token}`;

  const response = await fetch(BASE_URL + endpoint, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (response.status >= 400) {
    throw data || { error: "Request failed" };
  }

  return data;
}
