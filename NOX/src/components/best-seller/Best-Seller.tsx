import { Link } from "react-router-dom";
import { DummyData } from "../../data/Products";
import { forwardRef } from "react";
const BestSeller = forwardRef<HTMLElement>(({},ref)=>{
    const BestSeller = DummyData.slice(4,8);
    return(
        <section ref={ref}>
         <div className="Best-Sellers">
        <div className="Main-Heding">Customer Favorites</div>
        <div className="Seller-card-container">
            {BestSeller.map((item)=>{
                return(
                    <Link to={`/product/${item.id}`}>
                    <div className="seller-card" key={item.id}>
                <div className="Card-Image-Container">
                    <img className="fav1" src={item.ImgUrl} alt=""/>
                    <img className="fav1-1" src={item.Imgurl2} alt=""/>
                </div>
                <span>{item.MainTitle.slice(0,22)}</span>
                <span className="price">${item.price}</span>
            </div>
            </Link>
                )
            })}
            
            </div>
        </div> 
        </section>
    )
})
export default BestSeller;