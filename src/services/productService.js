import api from "./api";


export async function getProducts() {
  const response = await api.get("/products");
  const data = response.data;
  return Array.isArray(data) ? data : (data.products || data.data || []);
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);
  const data = response.data;
  return data.product || data.data || data;
}
