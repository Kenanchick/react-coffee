import { configureStore } from "@reduxjs/toolkit";
import filterSlice from "./slices/filterSlice";
import coffee from "./slices/coffeeSlice";
import cart from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    filterSlice,
    coffee,
    cart,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

console.log(store);
