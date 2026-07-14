import { useCart } from "../../hooks/useCart";
import { Link } from "react-router-dom";
import { GiShoppingCart } from "react-icons/gi";
const HeaderButtons = ()=>{
    
    const {cartItems} = useCart();
    return(
        <div className="header-buttons">
      <Link style={{textDecoration:'none'}} to={'/Login'}><button className="login">Login</button></Link>
     <Link to={'/Register'}><button className="register">Register</button></Link> 
      <Link className="" to={'/Cart'}><GiShoppingCart className="cart" /></Link><span>{cartItems.length}</span>
    </div>
    )
}
export default HeaderButtons;