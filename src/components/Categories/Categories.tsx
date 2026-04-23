import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../../redux/slices/filterSlice";
import type { RootState } from "../../redux/store";
import c from "./Categories.module.css";
import type { CategoryType } from "../../redux/slices/filterSlice";

import cn from "classnames";

export const categories = [
  { label: "Все", value: null },
  { label: "Американо", value: 0 },
  { label: "Капучино", value: 2 },
  { label: "Латте", value: 3 },
  { label: "Флет Уайт", value: 4 },
];

export const Categories = () => {
  const categoryState = useSelector(
    (state: RootState) => state.filterSlice.category,
  );
  const dispatch = useDispatch();

  const onChangeCategory = (category: CategoryType) => {
    dispatch(setCategory(category));
  };

  return (
    <div className={c.categories}>
      <ul>
        {categories.map((category) => {
          return (
            <li
              key={category.value}
              className={cn(
                c.item,
                category.value === categoryState.value ? c.active : "",
              )}
              onClick={() => onChangeCategory(category)}
            >
              {category.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
