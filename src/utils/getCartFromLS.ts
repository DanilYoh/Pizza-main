import { CartItem } from "../redux/cart/types";
import { calcTotalPrice } from "./calcTotalPrice";

export const getCartFromLS = () => {
  const data = localStorage.getItem("cart");
  let items: CartItem[] = [];

  if (data) {
    try {
      const parsedCart: unknown = JSON.parse(data);
      items = Array.isArray(parsedCart) ? (parsedCart as CartItem[]) : [];
    } catch {
      localStorage.removeItem("cart");
    }
  }

  const totalPrice = calcTotalPrice(items);

  return {
    items,
    totalPrice,
  };
};
