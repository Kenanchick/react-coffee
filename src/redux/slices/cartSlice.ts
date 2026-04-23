import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Item = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  type: string;
  size: string;
  count?: number;
};

export type CartItem = Item & {
  count: number;
};

type InitialState = {
  items: CartItem[];
  totalPrice: number;
  totalCoffee: number;
};

const initialState: InitialState = {
  items: [],
  totalPrice: 0,
  totalCoffee: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state: any, action: PayloadAction<Item>) {
      const findItem = state.items.find(
        (obj: any) => obj.id === action.payload.id,
      );

      if (findItem) {
        findItem.count++;
      } else {
        state.items.push({ ...action.payload, count: 1 });
      }

      state.totalPrice = state.items.reduce(
        (sum: number, obj: { price: number; count: number }) => {
          return obj.price * obj.count + sum;
        },
        0,
      );

      state.totalCoffee = state.items.reduce((sum: any, obj: any) => {
        return sum + obj.count;
      }, 0);
    },
    removeItem(state: any, action: PayloadAction<number>) {
      state.items = state.items.filter((obj: any) => obj.id != action.payload);

      state.totalPrice = state.items.reduce(
        (sum: number, obj: { price: number; count: number }) => {
          return obj.price * obj.count + sum;
        },
        0,
      );

      state.totalCoffee = state.items.reduce((sum: any, obj: any) => {
        return sum + obj.count;
      }, 0);
    },
    minusItem(state, action: PayloadAction<number>) {
      const findItem = state.items.find(
        (obj: any) => obj.id === action.payload,
      );

      if (findItem) {
        if (findItem.count > 1) {
          findItem.count -= 1;
        } else {
          state.items = state.items.filter((obj) => obj.id !== action.payload);
        }
      }

      state.totalPrice = state.items.reduce(
        (sum, obj) => obj.price * obj.count + sum,
        0,
      );

      state.totalCoffee = state.items.reduce((sum: any, obj: any) => {
        return sum + obj.count;
      }, 0);
    },
    plusItem(state, action: PayloadAction<number>) {
      const findItem = state.items.find(
        (obj: any) => obj.id === action.payload,
      );

      if (findItem) {
        findItem.count += 1;
      }

      state.totalPrice = state.items.reduce(
        (sum, obj) => obj.price * obj.count + sum,
        0,
      );

      state.totalCoffee = state.items.reduce((sum: any, obj: any) => {
        return sum + obj.count;
      }, 0);
    },
    clearItems(state: any) {
      state.items = [];
      state.totalPrice = 0;

      state.totalCoffee = state.items.reduce((sum: any, obj: any) => {
        return sum + obj.count;
      }, 0);
    },
  },
});

export const { addItem, removeItem, clearItems, minusItem, plusItem } =
  cartSlice.actions;

export default cartSlice.reducer;
