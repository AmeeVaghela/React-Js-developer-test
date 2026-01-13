// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// export const fetchProducts = createAsyncThunk(
//   "products/fetch",
//   async () => {
//     const res = await axios.get("https://dummyjson.com/products");
//     return res.data.products;
//   }
// );

// const productSlice = createSlice({
//   name: "products",
//   initialState: {
//     list: []
//   },
//   extraReducers: (builder) => {
//     builder.addCase(fetchProducts.fulfilled, (state, action) => {
//       state.list = action.payload;
//     });
//   }
// });

// export default productSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await API.get("/products");
    return res.data.products;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    list: []
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  }
});

export default productSlice.reducer;
