import { NavLink } from "react-router-dom"
import { CiShop } from "react-icons/ci";
import { MdCollectionsBookmark } from "react-icons/md";
import { GrHome } from "react-icons/gr";
import { GiTalk } from "react-icons/gi";
import { MdOutlineRoundaboutRight } from "react-icons/md";

 type SidebarProps = {
  isOpen: boolean;
};
function HamburgerNav({isOpen}:SidebarProps) {
 

  return (<>
<aside className={isOpen?"Open":""}>
       <div className="sidebar-header" >
         <div className="Ham-logo">
                 <h1>NOX</h1>
                 <span>Modern Women Fashion</span>
                </div>
       </div>
        <nav className="side-nav">
            <ul>
                <li><NavLink to="/" className={({isActive})=> isActive ? "active" : ""} ><GrHome/>Home</NavLink></li>
                <li><NavLink to="/Shop" className={({isActive})=>isActive?"active":""} ><CiShop/>Shop</NavLink></li>
                <li><NavLink to="/Collections" className={({isActive})=>isActive?"active":""} ><MdCollectionsBookmark />Collection</NavLink></li>
            </ul>
</nav>
<div className="sidebar-footer">
    <span><MdOutlineRoundaboutRight />Who We Are</span>
    <span><GiTalk />Get in Touch</span>
</div>
</aside>
</>
  )
}

export default HamburgerNav