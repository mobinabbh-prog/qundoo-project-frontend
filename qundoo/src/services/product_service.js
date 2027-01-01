import { apiRequest } from "./api";
import { productMock } from "../mocks/product_mock";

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

export const getProductById = (productId) => {
  const product = productMock.value.items.find((item) => item.id === productId);

  return Promise.resolve(product);
};
