import { updatedCartValue } from "./updatedCartValue";


export const getCartProductFromLS = () => {
  let cartProducts = localStorage.getItem("cartProductLS");
  if (!cartProducts) {
    return [];
  }

  cartProducts = JSON.parse(cartProducts);

  //update the cart button value
  updatedCartValue(cartProducts); 
  return cartProducts;
};
