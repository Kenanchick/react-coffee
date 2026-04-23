import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CategoryType = {
  label: string;
  value: number | null;
};

type SortType = {
  name: string;
  sortProperty: string;
};

type InitialState = {
  category: CategoryType;
  sort: SortType;
  pageCount: number;
};

const initialState: InitialState = {
  category: {
    label: "Все",
    value: null,
  },
  sort: { name: "популярности (возрастанию)", sortProperty: "rating" },
  pageCount: 1,
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<CategoryType>) {
      console.log(action);
      state.category = action.payload;
    },
    setSort(state, action: PayloadAction<SortType>) {
      state.sort = action.payload;
    },
    setPageCount(state, action: PayloadAction<number>) {
      state.pageCount = action.payload;
    },
  },
});

export const { setCategory, setSort, setPageCount } = filterSlice.actions;

export default filterSlice.reducer;
