import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../../redux/slices/filterSlice";
import type { RootState } from "../../redux/store";
import c from "./Sort.module.css";

type ListItem = {
  readonly name: string;
  readonly sortProperty: string;
};

export const list: ListItem[] = [
  { name: "популярности (возрастанию)", sortProperty: "rating" },
  { name: "популярности (убыванию)", sortProperty: "-rating" },
  { name: "цене (возрастанию)", sortProperty: "price" },
  { name: "цене (убыванию)", sortProperty: "-price" },
  { name: "алфавиту (возрастанию)", sortProperty: "name" },
  { name: "алфавиту (убыванию)", sortProperty: "-name" },
];

export const Sort = () => {
  const selectedSort = useSelector(
    (state: RootState) => state.filterSlice.sort,
  );
  const dispath = useDispatch();

  const onChangeSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const findSort = list.find((obj) => obj.sortProperty === e.target.value);

    if (findSort) {
      dispath(setSort(findSort));
    }
  };
  return (
    <div className={c.sort}>
      <b>Сортировка по: </b>

      <div className={c.selectWrapper}>
        <select
          value={selectedSort.sortProperty}
          onChange={onChangeSort}
          className={c.select}
        >
          {list.map((obj) => (
            <option key={obj.sortProperty} value={obj.sortProperty}>
              {obj.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
