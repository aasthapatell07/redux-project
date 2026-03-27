import { createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const resp = await fetch(`${API_URL}/products`);
    const jsonResp = await resp.json();
    return jsonResp;
  }
);