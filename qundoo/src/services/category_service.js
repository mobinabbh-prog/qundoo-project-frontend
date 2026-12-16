import { apiRequest } from "./api";

export async function getCategories() {
  const data = await apiRequest("/api/categories");

  return data.value;
}
