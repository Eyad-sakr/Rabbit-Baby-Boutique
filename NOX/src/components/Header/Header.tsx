import Navbar from "./Nav";
import HeaderButtons from "./header-buttons";
import { useLocation } from "react-router-dom";
import HamburgerNav from "./HamburgerNav";

 function Header () {
    const location = useLocation();
    return( 
        <>
        <header className={location.pathname === "/" ? "header" : "Shop-Header"}>
  <div className="header-inner">
    {/* <!-- Logo --> */}
    <div className="logo">
      NOX
    </div>
      <Navbar/>
      <HamburgerNav/>
    <HeaderButtons />
    </div>
    </header>
      </>
    

  

    )
}
export default Header;