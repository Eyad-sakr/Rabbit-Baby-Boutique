import {  useState } from "react";
import { DummyData } from "../../data/Products"
import { Link } from "react-router-dom";
function CollectionsProducts() {
    const [visibleCount,setvisibleCount]=useState(8);
   const itemstoshow = DummyData.slice(0,visibleCount)
    const handleLoadMore = () => {
  setvisibleCount((prev) => prev + 8);
};
  return (<>
  {itemstoshow.map((product)=>{return(
     <div key={product.id} className="collection-card">
                    <div className="ImgBox">
                        <img src={product.ImgUrl} className="Main-Image" alt="" />
                        <img src={product.Imgurl2} className="Hovered-Image" alt="" />
                    </div>
                    <h1>{product.MainTitle}</h1>
                    <p>{product.SecondTilte}</p>
                    <span className="price">${product.price}<Link to={`/product/${product.id}`}>View Details</Link></span>
                    </div>)
  })}
  <button type="button" onClick={handleLoadMore}> Load more </button>
  </>
  )
}

export default CollectionsProducts