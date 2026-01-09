import { getCartProductFromLS } from "./getCart";
import { showToast } from "./showToast";
import { updatedCartValue } from "./updatedCartValue";

// to get the cart data from localStorage

getCartProductFromLS();

// to add the data into localStorage


export const addToCart = (event, id, stock) => {
  let arrLocalStorageProd = getCartProductFromLS();

  const currProductEle = document.querySelector(`#card${id}`);
  let quantity = currProductEle.querySelector(".productQuantity").innerText;
  let price = currProductEle.querySelector(".productPrice").innerText;
  price = price.replace("PKR", "");

  let existingProduct = arrLocalStorageProd.find((curProd) => {
    return curProd.id === id;
  });

  if (existingProduct && quantity > 1) {
    quantity = Number(existingProduct.quantity) + Number(quantity);
    price = Number(price * quantity);
    let updatedCart = { id, quantity, price };
    
    updatedCart =  arrLocalStorageProd.map((curProd) => {
      return curProd.id === id ? updatedCart : curProd;
    });
    localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));

      //show toast when product add or delete
  showToast("add" , id);

    
  }
  if (existingProduct) {
    return false;
  }

  price = Number(price * quantity);

  quantity = Number(quantity);

  let updatedCart = { id, quantity, price };
  arrLocalStorageProd.push(updatedCart);
  localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProd));

  //update the cart button value
  updatedCartValue(arrLocalStorageProd);
   //show toast when product add or delete
  showToast("add" , id);
};
