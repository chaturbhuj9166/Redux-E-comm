import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= FETCH CART PRODUCTS ================= */

export const fetchCartProducts = createAsyncThunk(
  "cart/fetchCartProducts",
  async (cartIds) => {
    if (!cartIds || cartIds.length === 0) return [];

    const response = await axios.get("https://fakestoreapi.com/products");
    const allProducts = response.data;

    const filtered = allProducts.filter((item) =>
      cartIds.includes(item.id)
    );

    return filtered.map((item) => ({
      ...item,
      qty: 1,
    }));
  }
);

/* ================= SLICE ================= */

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartIds: JSON.parse(localStorage.getItem("cartIds")) || [],
    cartProducts: JSON.parse(localStorage.getItem("cartProducts")) || [],
    loading: false,
  },

  reducers: {
    addToCart: (state, action) => {
      const id = action.payload;

      if (!state.cartIds.includes(id)) {
        state.cartIds.push(id);
      }

      localStorage.setItem("cartIds", JSON.stringify(state.cartIds));
    },

    removeFromCart: (state, action) => {
      const id = action.payload;

      state.cartIds = state.cartIds.filter((item) => item !== id);
      state.cartProducts = state.cartProducts.filter(
        (item) => item.id !== id
      );

      localStorage.setItem("cartIds", JSON.stringify(state.cartIds));
      localStorage.setItem(
        "cartProducts",
        JSON.stringify(state.cartProducts)
      );
    },

    quantityAdd: (state, action) => {
      const id = action.payload;
      const item = state.cartProducts.find((p) => p.id === id);
      if (item) item.qty += 1;

      localStorage.setItem(
        "cartProducts",
        JSON.stringify(state.cartProducts)
      );
    },

    quantityLess: (state, action) => {
      const id = action.payload;
      const item = state.cartProducts.find((p) => p.id === id);
      if (item && item.qty > 1) item.qty -= 1;

      localStorage.setItem(
        "cartProducts",
        JSON.stringify(state.cartProducts)
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCartProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.cartProducts = action.payload;

        localStorage.setItem(
          "cartProducts",
          JSON.stringify(state.cartProducts)
        );
      })
      .addCase(fetchCartProducts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  quantityAdd,
  quantityLess,
} = cartSlice.actions;

export default cartSlice.reducer;
