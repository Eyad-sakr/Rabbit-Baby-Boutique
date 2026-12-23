import { useCart } from "../../hooks/useCart";
import CartCard from "./CartCard";
function ShowCartitems() {
  const {cartItems,incrementQuantity,decrementQuantity,removeItem}=useCart();
    
  return (<>
 
       {cartItems.map((item)=>
       (
         <CartCard key={item.id}
          Item= {item}
          onIncrement={() => incrementQuantity(item.id)}
          onDecrement={() => decrementQuantity(item.id)}
          onRemove={() => removeItem(item.id)}/>
       )
       )}
    
     
     </>
  )
}

export default ShowCartitems