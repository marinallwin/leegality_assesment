const BASE_URL = 'https://dummyjson.com';

async function handleResponse(response) {
  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  return handleResponse(response);
}

export async function fetchAllProducts() {
  const response = await fetch(`${BASE_URL}/products?limit=0`);
  return handleResponse(response);
}

export async function fetchProductsByCategory(categorySlug) {
  const response = await fetch(`${BASE_URL}/products/category/${categorySlug}`);
  return handleResponse(response);
}

export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse(response);
}
