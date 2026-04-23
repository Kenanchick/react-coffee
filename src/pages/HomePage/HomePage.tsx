import c from "./HomePage.module.css";

import { useEffect } from "react";
import { API_URL } from "../../constans";
import { Categories } from "../../components/Categories";
import { Sort } from "../../components/Sort";
import { CoffeeBlockList } from "../../components/CoffeeBlockList";
import { Pagination } from "../../components/Pagination";

import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../redux/store";

import { fetchCoffees } from "../../redux/slices/coffeeSlice";

type Props = {
  searchValue: string;
};

export const HomePage = ({ searchValue }: Props) => {
  const dispatch = useDispatch<AppDispatch>();

  const totalPage = useSelector((state: RootState) => state.coffee.totalPages);
  const coffees = useSelector((state: RootState) => state.coffee.items);
  const status = useSelector((state: RootState) => state.coffee.status);

  const categoryState = useSelector(
    (state: RootState) => state.filterSlice.category,
  );
  const selectedSort = useSelector(
    (state: RootState) => state.filterSlice.sort,
  );
  const pageCount = useSelector(
    (state: RootState) => state.filterSlice.pageCount,
  );

  useEffect(() => {
    let url = `${API_URL}/coffees?_sort=${selectedSort.sortProperty}`;
    if (categoryState.value !== null) {
      url += `&category=${categoryState.value}`;
    }

    dispatch(fetchCoffees({ url, pageCount }));
  }, [categoryState, selectedSort, pageCount]);

  const searchedCoffees = coffees.filter((item) =>
    item.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <>
      <div className="content__top">
        <Categories />
        <Sort />
      </div>
      <h2 className="content__title">Все кофе</h2>
      {status === "error" ? (
        <div className={c.errorInfo}>
          <h2>Произошла ошибка 🙁</h2>
          <p>
            К сожалению, не удалось получить коффе. Попробуйте повторить попытку
            позже
          </p>
        </div>
      ) : (
        <CoffeeBlockList
          coffees={searchedCoffees}
          isLoading={status === "loading"}
        />
      )}

      <Pagination totalPage={totalPage} />
    </>
  );
};
