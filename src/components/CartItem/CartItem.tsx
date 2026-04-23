import c from "./CartItem.module.css";
import { useDispatch } from "react-redux";
import { removeItem, minusItem, plusItem } from "../../redux/slices/cartSlice";
import type { Item } from "../../pages/CartPage/CartPage";

export const CartItem = ({
  id,
  name,
  price,
  imageUrl,
  size,
  type,
  count,
}: Item) => {
  const dispatch = useDispatch();

  const onDeleteItem = () => {
    dispatch(minusItem(id));
  };

  const onPlusItem = () => {
    dispatch(plusItem(id));
  };

  const onDeleteAllItem = () => {
    dispatch(removeItem(id));
  };

  return (
    <div className={c.item}>
      <div className={c.itemInfo}>
        <img className={c.itemImage} src={imageUrl} alt={name} />

        <div className={c.itemText}>
          <h3 className={c.itemTitle}>{name}</h3>
          <div className={c.wrapperDesc}>
            <p className={c.itemDesc}>{type}</p>
            <p className={c.itemDesc}>{size}</p>
          </div>
        </div>
      </div>

      <div className={c.itemActions}>
        <div className={c.countBlock}>
          <button
            className={`${c.countBtn} ${c.minus}`}
            type="button"
            onClick={onDeleteItem}
          >
            −
          </button>
          <b className={c.count}>{count}</b>
          <button
            className={`${c.countBtn} ${c.plus}`}
            type="button"
            onClick={onPlusItem}
          >
            +
          </button>
        </div>

        <div className={c.price}>{price} ₽</div>

        <button className={c.removeBtn} type="button" onClick={onDeleteAllItem}>
          ×
        </button>
      </div>
    </div>
  );
};
