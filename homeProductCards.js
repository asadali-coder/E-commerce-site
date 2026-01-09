import { addToCart } from "./addToCart";
import { homeQuantityToggle } from "./homeQuantityToggle";

const productsContainer = document.querySelector("#productContainer");
const productTemplate = document.querySelector("#productTemplate");

// const cartIncrementBtn = document.querySelector(".cartIncrement");
// const cartDecrementBtn = document.querySelector(".cartDecrement");

export const showProductsContainer = (products) => {
  if (!products) {
    return false;
  }

  products.forEach((currProduct) => {
    const {category, description, id, image, name, price, stock } =
      currProduct;

    const productClone = document.importNode(productTemplate.content, true);
    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
    productClone.querySelector(".category").textContent = category;
    productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productDescription").textContent = description;
    productClone.querySelector(".productPrice").textContent = `PKR ${price}`;
    productClone.querySelector(".productActualPrice").textContent = `PKR ${
      price * 4
    }`;
    productClone.querySelector(".productStock").textContent = stock;

    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        homeQuantityToggle(event, id, stock);
      });

      productClone.querySelector(".add-to-cart-button").addEventListener("click" , (event)=>{
        addToCart(event , id ,stock);
      })

    productsContainer.append(productClone);
  });
};
