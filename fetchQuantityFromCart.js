import { getCartProductFromLS } from "./getCart";

export const fetchQuantityFromCartLS = (id , price) =>{
let cartProducts = getCartProductFromLS();


let existingProduct = cartProducts.find((curProd)=> curProd.id===id );
let quantity = 1;
if(existingProduct){
    quantity = existingProduct.productQuantity
    price = existingProduct.productPrice

}
return{ quantity , price}
};