import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../src/slices/productSlice";
import cartReducer from "../src/slices/cartSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
  },
});
