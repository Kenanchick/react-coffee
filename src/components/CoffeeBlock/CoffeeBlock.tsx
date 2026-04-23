import cn from "classnames";
import c from "./CoffeeBlock.module.css";

import { useState } from "react";
import type { RootState } from "../../redux/store";

import { useDispatch, useSelector } from "react-redux";

import { addItem } from "../../redux/slices/cartSlice";

type Props = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  sizes: string[];
  types: number[];
};

type Item = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  size: string;
  type: string;
};

const typesNames = ["Традиционное", "Альтернитивное"];

export const CoffeeBlock = ({
  id,
  name,
  price,
  imageUrl,
  sizes,
  types,
}: Props) => {
  const dispatch = useDispatch();
  const count = useSelector(
    (state: RootState) =>
      state.cart.items.find((obj: Item) => obj.id === id)?.count ?? 0,
  );
  const [activeType, setActiveType] = useState<number>(0);
  const [activeSize, setActiveSize] = useState<number>(0);

  const onClickAdd = () => {
    const item: Item = {
      id,
      name,
      price,
      imageUrl,
      type: typesNames[activeType],
      size: sizes[activeSize],
    };
    dispatch(addItem(item));
  };

  return (
    <div className={c.coffeBlock}>
      <img className={c.image} src={imageUrl} alt="Coffee" />

      <h4 className={c.title}>{name}</h4>

      <div className={c.selector}>
        <div className={c.row}>
          {types.map((type, index) => {
            return (
              <button
                key={type}
                className={cn(c.option, activeType === index ? c.active : "")}
                onClick={() => setActiveType(index)}
              >
                {type === 0
                  ? "традиционное"
                  : type === 1
                    ? "альтернативное"
                    : "обычное"}
              </button>
            );
          })}
        </div>

        <div className={c.row}>
          {sizes.map((size, index) => {
            return (
              <button
                key={size}
                className={cn(c.option, activeSize === index ? c.active : "")}
                onClick={() => setActiveSize(index)}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className={c.bottom}>
        <div className={c.price}>от {price}₽</div>

        <button className={c.button} onClick={onClickAdd}>
          <span>+ Добавить</span>
          {count !== 0 && <i className={c.count}>{count}</i>}
        </button>
      </div>
    </div>
  );
};
