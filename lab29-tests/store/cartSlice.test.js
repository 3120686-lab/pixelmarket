import test from "node:test";
import assert from "node:assert/strict";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer, {
  addItem,
  removeItem,
  clearCart,
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
  selectIsInCart,
} from "./cartSlice.js";

const product = {
  id: 1,
  title: "Landing Page Template",
  price: 18,
  quantity: 2,
};
const second = { id: 2, title: "Social Media Kit", price: 16, quantity: 1 };
const makeStore = () => configureStore({ reducer: { cart: cartReducer } });

test("adding an item preserves the previous state snapshot", () => {
  const store = makeStore();
  const before = store.getState();
  store.dispatch(addItem(product));
  assert.deepEqual(before.cart.items, []);
  assert.equal(selectCartItems(store.getState())[0].quantity, 2);
  assert.equal(selectIsInCart(store.getState(), 1), true);
});
test("repeated actions merge the same product and selectors sum quantities", () => {
  const store = makeStore();
  store.dispatch(addItem(product));
  store.dispatch(addItem(product));
  store.dispatch(addItem(second));
  assert.equal(selectCartItems(store.getState()).length, 2);
  assert.equal(selectTotalQuantity(store.getState()), 5);
  assert.equal(selectTotalPrice(store.getState()), 88);
});
test("invalid quantities and malformed products do not change the cart", () => {
  const store = makeStore();
  for (const quantity of [0, -1, 1.5, 100, NaN])
    store.dispatch(addItem({ ...product, quantity }));
  store.dispatch(addItem({ ...product, price: -1 }));
  store.dispatch(addItem(null));
  assert.deepEqual(selectCartItems(store.getState()), []);
});
test("removal updates membership, count and total", () => {
  const store = makeStore();
  store.dispatch(addItem(product));
  store.dispatch(addItem(second));
  store.dispatch(removeItem(1));
  assert.equal(selectIsInCart(store.getState(), 1), false);
  assert.equal(selectTotalQuantity(store.getState()), 1);
  assert.equal(selectTotalPrice(store.getState()), 16);
});
test("clearing and adding again starts a fresh cart", () => {
  const store = makeStore();
  store.dispatch(addItem(product));
  store.dispatch(clearCart());
  assert.equal(selectTotalQuantity(store.getState()), 0);
  store.dispatch(addItem(second));
  assert.equal(selectTotalPrice(store.getState()), 16);
});
