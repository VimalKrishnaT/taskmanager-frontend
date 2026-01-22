const API_BASE = "https://django-task-manager-api.onrender.com/api";

export async function apiRequest(endpoint, method = "GET", body = null, token = null) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  // ✅ handle 204 No Content (DELETE)
  if (res.status === 204) {
    return null;
  }

  const data = await res.json();
  return data;
}
