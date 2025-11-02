import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    { id: 1, name: "Monstera", price: 25, category: "Indoor", image: "https://i.imgur.com/zJ0H0CQ.jpg" },
    { id: 2, name: "Snake Plant", price: 20, category: "Indoor", image: "https://i.imgur.com/QlPbO6G.jpg" },
    { id: 3, name: "Aloe Vera", price: 15, category: "Succulent", image: "https://i.imgur.com/vbGzHAc.jpg" },
    { id: 4, name: "Spider Plant", price: 18, category: "Hanging", image: "https://i.imgur.com/2pV3a0X.jpg" },
    { id: 5, name: "Peace Lily", price: 22, category: "Indoor", image: "https://i.imgur.com/sBHuG0F.jpg" },
    { id: 6, name: "Cactus", price: 10, category: "Succulent", image: "https://i.imgur.com/NsBwoVq.jpg" },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export const selectProducts = (state) => state.products.products;
export default productsSlice.reducer;
