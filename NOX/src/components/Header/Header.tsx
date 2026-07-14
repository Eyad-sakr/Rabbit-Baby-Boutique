import Navbar from "./Nav";
import HeaderButtons from "./header-buttons";
import { useLocation } from "react-router-dom";
import HamburgerNav from "./HamburgerNav";
import { useState } from "react";

 function Header () {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    return( 
        <>
        
        <header className={location.pathname === "/" ? "header" : "Shop-Header"}>
  <div className="header-inner">
    {/* <!-- Logo --> */}
     <button
  className={`menu-btn ${isOpen ? "active" : ""}`}
  onClick={() => setIsOpen(!isOpen)}
>
  ☰
</button>
    <div className="logo">
      NOX
    </div>
      <Navbar/>
      
      <HamburgerNav isOpen={isOpen}/>
    <HeaderButtons />
    </div>
    </header>
      </>
    

  

    )
}
export default Header;