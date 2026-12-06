export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiGet(path) {
  try {
    const response = await fetch(`${API_URL}${path}`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
