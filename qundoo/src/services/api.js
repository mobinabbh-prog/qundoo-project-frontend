const BASE_URL = "https://ghando.onrender.com";

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  const data = await response.json();

  if (!response.ok || data.isSuccess === false) {
    throw new Error(data.error?.message || "خطا در دریافت اطلاعات");
  }

  return data;
}


