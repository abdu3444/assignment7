// productsApi.js - data fetching only (no React, no JSX)
const BASE_URL = 'https://dummyjson.com/products'

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  // fetch only rejects on network errors, so a failed status must be checked by hand
  if (!response.ok) {
    const error = new Error(
      response.status === 404 ? 'Product not found' : `Request failed with status ${response.status}`,
    )
    error.status = response.status
    throw error
  }
  return response.json()
}

export async function fetchProducts(signal) {
  const data = await getJson(`${BASE_URL}?limit=100`, signal)
  return data.products
}

export async function fetchProduct(id, signal) {
  return getJson(`${BASE_URL}/${encodeURIComponent(id)}`, signal)
}
