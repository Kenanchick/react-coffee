import c from "./CoffeeBlockList.module.css";

import { CoffeeBlock } from "../CoffeeBlock";

import { CoffeeSkeleton } from "./CoffeeSkeleton";
import type { Coffee } from "../../redux/slices/coffeeSlice";

type PropsCoffeBlock = {
  coffees: Coffee[];
  isLoading: boolean;
};

export const CoffeeBlockList = ({ coffees, isLoading }: PropsCoffeBlock) => {
  return (
    <div className={c.content}>
      {isLoading &&
        [...new Array(4)].map((_, index) => <CoffeeSkeleton key={index} />)}
      {!isLoading &&
        coffees.map((coffee: Coffee) => (
          <CoffeeBlock
            key={coffee.id}
            id={coffee.id}
            name={coffee.name}
            price={coffee.price}
            imageUrl={coffee.imageUrl}
            sizes={coffee.sizes}
            types={coffee.types}
          />
        ))}
    </div>
  );
};
