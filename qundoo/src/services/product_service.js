import { apiRequest } from "./api";

export async function getProductsByCategory(
  category_id,
  pageIndex = 1,
  pageLimit = 20,
) {
  const endpoint = `/api/categories/${category_id}/products?PageIndex=${pageIndex}&PageLimit=${pageLimit}`;

  const data = await apiRequest(endpoint);

  return data.value;
}

export async function getSearchProduct(query, pageIndex = 1, pageLimit = 20) {
  const endpoint = `/api/products/search?search=${query}&PageIndex=${pageIndex}&PageLimit=${pageLimit}`;

  const data = await apiRequest(endpoint);

  return data.value;
}
