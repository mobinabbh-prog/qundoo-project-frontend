import { apiRequest } from "./api";

export async function getProductsByCategory(
  category_id,
  pageIndex = 1,
  pageLimit = 10
) {
  const endpoint =
    `/api/categories/${category_id}/products?PageIndex=${pageIndex}&PageLimit=${pageLimit}`;

  const data = await apiRequest(endpoint);

  return data.value;
}