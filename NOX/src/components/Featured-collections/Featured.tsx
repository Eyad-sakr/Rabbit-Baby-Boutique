import { Link } from "react-router-dom";
import { DummyData } from "../../data/Products";
const Featured = ()=>{
    const Fetured = DummyData.slice(0,4);
    return(
        <div className="Featured">
        
            <div className="Main-Heading">
                Collections
            </div>
<div className="Card-container">
                {Fetured.map((item)=>{return(
                    <Link key={item.id} to={`/product/${item.id}`}>
                    <div className="card" >
                    <div className="Card-Image-Container">
                                <img className="Feturedimg1" src={item.ImgUrl} alt=""/>
                                <img className="Feturedimg1-2" src={item.Imgurl2} alt=""/>
                    </div>
                   <span> {item.MainTitle} </span>
                </div>
                </Link>
                )})}
                </div>
        
    </div>
    )
}
export default Featured;