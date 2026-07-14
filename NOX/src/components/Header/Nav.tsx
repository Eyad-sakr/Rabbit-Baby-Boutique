import { NavLink } from "react-router-dom";


function Navbar() {

    return (
        <nav className="nav">
            <ul>
                <li><NavLink to="/" className={({isActive})=> isActive ? "active" : ""} >Home</NavLink></li>
                <li><NavLink to="/Shop" className={({isActive})=>isActive?"active":""} >Shop</NavLink></li>
                <li><NavLink to="/Collections" className={({isActive})=>isActive?"active":""} >Collection</NavLink></li>
            </ul>
        </nav>
    );
}
export default Navbar;
