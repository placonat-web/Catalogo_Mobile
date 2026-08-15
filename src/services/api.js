import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const MALE_CATEGORIES = [
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
];

export const FEMALE_CATEGORIES = [
  'womens-bags',
  'womens-dresses',
  'womens-jewellery',
  'womens-shoes',
  'womens-watches',
];

export async function getProductsByCategories(categories) {
  const responses = await Promise.allSettled(
    categories.map((category) =>
      api.get(`/products/category/${category}`)
    )
  );

  const successful = responses
    .filter((result) => result.status === 'fulfilled')
    .map((result) => result.value.data.products)
    .flat();

  if (successful.length === 0) {
    throw new Error('Não foi possível carregar os produtos.');
  }

  const uniqueProducts = Array.from(
    new Map(successful.map((product) => [product.id, product])).values()
  );

  return uniqueProducts;
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}

export default api;