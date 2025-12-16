import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

export const fetchProducts = (category, search) => {
  const params = {};
  if (category) params.category = category;
  if (search) params.search = search;

  return axios.get(API_URL, { params });
};
