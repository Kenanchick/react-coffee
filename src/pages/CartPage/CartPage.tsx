import c from "./CartPage.module.css";
import type { RootState } from "../../redux/store";

import { useDispatch, useSelector } from "react-redux";

import { CartItem } from "../../components/CartItem/CartItem";

import { clearItems } from "../../redux/slices/cartSlice";
import { Link } from "react-router-dom";

export type Item = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  size: string;
  count: number;
  type: string;
};

export const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  const totalPrice = useSelector((state: RootState) => state.cart.totalPrice);

  const totalCoffee = useSelector((state: RootState) => state.cart.totalCoffee);

  const onClearCart = () => {
    dispatch(clearItems());
  };
  return (
    <div className={c.content}>
      <div className={c.container}>
        <div className={c.cart}>
          <div className={c.cartTop}>
            <h2 className={c.title}>
              <span className={c.cartIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#000000"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
              </span>
              Корзина
            </h2>

            <button className={c.clearBtn} type="button" onClick={onClearCart}>
              <span className={c.trashIcon}></span>
              Очистить корзину
            </button>
          </div>

          <div className={c.items}>
            {!items.length ? (
              <div className={c.empty}>
                <h3>Корзина пустая...</h3>
              </div>
            ) : (
              items.map((item: Item) => (
                <CartItem
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  imageUrl={item.imageUrl}
                  size={item.size}
                  type={item.type}
                  price={item.price}
                  count={item.count}
                />
              ))
            )}

            <div className={c.cartBottom}>
              <div className={c.details}>
                <span>
                  Всего пицц: <b>{totalCoffee} шт.</b>
                </span>
                <span>
                  Сумма заказа: <b className={c.totalPrice}>{totalPrice} ₽</b>
                </span>
              </div>
            </div>
          </div>

          <div className={c.bottomButtons}>
            <Link to="/" className={`${c.button} ${c.backBtn}`}>
              Вернуться назад
            </Link>

            <button className={`${c.button} ${c.payBtn}`} type="button">
              Оплатить сейчас
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
