import { memo } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { CartItem } from "../../Context/ShoppingCartContext";
interface CartCarfProps  {
    Item: CartItem ,
   onIncrement:()=>void,
   onDecrement:()=>void,
    onRemove:()=>void



}
const CartCard = memo(({ Item, onIncrement, onDecrement, onRemove }:CartCarfProps) => {
  return (<>
    <div className="Cart-card">
       <img src={Item.ImgUrl} alt="" />
                  <h1>{Item.MainTitle}</h1> 
                  <span>${Item.price}</span>
                  <div className="Quantity">
                     <button className="increment"type="button" onClick={onIncrement}>+</button>
                    <strong className="Quantity-number">{Item.Quantitynum}</strong>
                    <button className="decrement"type="button"onClick={onDecrement}>-</button>
                    </div>
                  <button type="button" className="DelteCartItem" onClick={onRemove}><FaRegTrashAlt /></button>
      </div>
    </>
  );
});

export default CartCard