import products from "./api/products.json";
import { fetchQuantityFromCartLS } from "./fetchQuantityFromCart";
import { getCartProductFromLS } from "./getCart";
import { incrementDecrement } from "./incrementDecrement";
import { removeProdFromCart } from "./removeProdFromCart";
import { updateCartProductTotal } from "./updateCartProductTotal";
let cartVal = [];

let cartProducts = getCartProductFromLS();
let filteredProducts = products.filter((curProd) => {
  return cartProducts.some((curEle) => curEle.id === curProd.id);
});

// to update the addToCart page
const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");

const showCartProducts = () => {
  filteredProducts.forEach((curProd) => {
    const { category, id, image, name, stock, price } = curProd;
    let productClone = document.importNode(templateContainer.content, true);
    const lSActualData = fetchQuantityFromCartLS(id, price);

    //  productClone.querySelector(".stockElement").addEventListener("load",(event)=>{
    // console.log(incrementDecrement(event, id, stock , price))
    //  })

    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
    productClone.querySelector(".category").textContent = category;
    productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productQuantity").textContent =
      lSActualData.quantity;
    productClone.querySelector(".productPrice").textContent =
      lSActualData.price;
    productClone
      .querySelector(".remove-to-cart-button")
      .addEventListener("click", () => {
        removeProdFromCart(id);
      });

    productClone
      .querySelector(".cartIncrement")
      .addEventListener("click", (event) => {
        incrementDecrement(event, id, stock, price);
      });

    productClone
      .querySelector(".cartDecrement")
      .addEventListener("click", (event) => {
        incrementDecrement(event, id, stock, price);
      });
    productClone.querySelector(".stockElement").textContent = quantity;

    cartElement.appendChild(productClone);
  });
};

// Showing the cartProducts
showCartProducts();

// calculate the card total price
updateCartProductTotal();

const itemsJSON = localStorage.getItem("cartProductLS");

// Parse the JSON string back into an array of objects


