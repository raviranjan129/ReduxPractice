import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addToCart(state, action) {
      const product = action.payload;
      const existingItem = state.items.find(
        item => item.id === product.id
      );

      state.totalQuantity += 1;
      state.totalAmount += product.price;

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += product.price;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
          totalPrice: product.price,
        });
      }
    },

    increaseQty(state, action) {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (!item) return;

      item.quantity += 1;
      item.totalPrice += item.price;

      state.totalQuantity += 1;
      state.totalAmount += item.price;
    },

    decreaseQty(state, action) {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (!item) return;

      item.quantity -= 1;
      item.totalPrice -= item.price;

      state.totalQuantity -= 1;
      state.totalAmount -= item.price;

      if (item.quantity === 0) {
        state.items = state.items.filter(
          i => i.id !== action.payload
        );
      }
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
} = cartSlice.actions;

export default cartSlice.reducer;
