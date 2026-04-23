import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export type Coffee = {
  id: number;
  imageUrl: string;
  name: string;
  types: number[];
  sizes: string[];
  price: number;
  category: number;
  rating: number;
};

type FetchPizzasArgs = {
  url: string;
  pageCount: number;
};

export const fetchCoffees = createAsyncThunk(
  "coffee/fetchCoffeeById",
  async ({ url, pageCount }: FetchPizzasArgs, thunkApi) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const res = await axios.get(`${url}&_page=${pageCount}&_per_page=4`);

    console.log(thunkApi);

    return {
      items: res.data.data,
      totalPages: res.data.pages,
    };
  },
);

type InitialState = {
  items: Coffee[];
  totalPages: number;
  status: "loading" | "success" | "error";
};

const initialState: InitialState = {
  items: [],
  totalPages: 0,
  status: "loading",
};

const coffeeSlice = createSlice({
  name: "coffee",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoffees.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCoffees.fulfilled, (state, action) => {
        state.status = "success";
        state.items = action.payload.items;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchCoffees.rejected, (state) => {
        state.status = "error";
        state.items = [];
      });
  },
});

export default coffeeSlice.reducer;
