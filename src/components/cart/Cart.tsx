import OrderSummry from "./OrderSummry";
import Header from "../Header/Header";
import ShowCartitems from "./ShowCartitems";
import Footer from "../Footer/Footer";
import { useCart } from "../../hooks/useCart";
import { GiShoppingCart } from "react-icons/gi";
import { Link } from "react-router-dom";
const Cart = ()=>{
    const {cartItems} = useCart();
    if (cartItems.length === 0) return (
        <>
        <Header/>
  <div className="empty-cart">
    <GiShoppingCart size={64} />
    <h2>Your cart is empty</h2>
    <Link to="/Collections">Continue Shopping</Link>
  </div>
  <Footer/>
  </>
);
    return(
       <>
       <Header/>
       <div className="Cart">
        <div className="Main-Heading">Your Cart</div>
        <div className="Cart-container">
        <div><ShowCartitems /></div>
        <OrderSummry />
        </div>
       </div>
       <Footer/>
       </>
    )
}
export default Cart;