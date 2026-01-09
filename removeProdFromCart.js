import { getCartProductFromLS } from "./getCart";
import { showToast } from "./showToast";
import { updateCartProductTotal } from "./updateCartProductTotal";
import { updatedCartValue } from "./updatedCartValue";

export const removeProdFromCart =(id)=>{
    let cartProducts = getCartProductFromLS();

 cartProducts = cartProducts.filter((curProd) =>curProd.id !== id);

   // update the localStorage after removing the item

 localStorage.setItem("cartProductLS", JSON.stringify(cartProducts));


//  To remove the div on click 
 let removeDiv = document.getElementById(`card${id}`);
 if(removeDiv){
    removeDiv.remove();

    //show toast when product add or delete
    showToast("delete" , id); 
 }


 // calculating the card total in our cartProducts page
  updateCartProductTotal(); 

 updatedCartValue(cartProducts);
};