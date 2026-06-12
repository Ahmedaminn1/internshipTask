const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Fetches products from the Fake Store API.
 * @param {object} options - Options containing abort signal etc.
 * @returns {Promise<Array>} List of products
 */
export async function fetchProducts(options = {}) {
  const response = await fetch(`${API_BASE_URL}/products`, options);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
  }
  console.log('Fetched products successfully');
  return response.json();
}

/**
 * Fetches all categories from the Fake Store API.
 * @param {object} options - Options containing abort signal etc.
 * @returns {Promise<Array>} List of categories
 */
export async function fetchCategories(options = {}) {
  const response = await fetch(`${API_BASE_URL}/products/categories`, options);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
  }
  console.log('Fetched categories successfully');
  return response.json();
}
