import { api } from "../api";

export async function getProducts({
  page = 1,
  limit = 12,
  search = "",
  brand = "",
  category = "",
} = {}) {
  const { data } = await api.get("/products", {
    params: {
      page,
      limit,
      search,
      brand,
      category,
    },
  });

  return {
    products: Array.isArray(data?.products) ? data.products : [],
    total: Number(data?.total || 0),
    page: Number(data?.page || page),
    pages: Number(data?.pages || 1),
  };
}

export async function getProductById(id) {
  const { data } = await api.get(`/products/${id}`);
  return data;
}

export async function deleteProductById(id) {
  const { data } = await api.delete(`/products/${id}`);
  return data;
}

export async function createProduct(payload) {
  const { data } = await api.post("/products", payload);
  return data;
}

export async function updateProductById(id, payload) {
  const { data } = await api.put(`/products/${id}`, payload);
  return data;
}

export async function uploadProductImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
}

