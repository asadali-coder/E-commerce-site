import { getCartProductFromLS } from "./getCart";

export const updateCartProductTotal = () => {
  let productSubTotal = document.querySelector(".productSubTotal");
  let productFinalTotal = document.querySelector(".productFinalTotal");

  let localCartProducts = getCartProductFromLS();
  let initial = 0;
  let totalProductPrice = localCartProducts.reduce((accum, curValue) => {
  let productPrice = parseInt(curValue.price) || 0;
    return accum + productPrice;
  }, initial);

  productSubTotal.innerHTML = `PKR ${totalProductPrice}`;
  productFinalTotal.innerHTML = `PKR ${totalProductPrice + 100}`;
};
