import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.js";

export function createAppStore() {
  return configureStore({ reducer: { cart: cartReducer } });
}
