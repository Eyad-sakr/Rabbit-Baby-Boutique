import { memo } from "react";
import { DummyDatatypes } from "../../data/Products";
interface Productcardtype {
  product:DummyDatatypes,
  onAdd:()=>void
}
const ProductCard = memo(({ product, onAdd }: Productcardtype) => {
  return (
       <div className="shop-card">
                    <div className="ImgBox">
                        <img src={product.ImgUrl} className="Main-Image" alt="" />
                        <img src={product.Imgurl2} className="Hovered-Image" alt="" />
                    </div>
                    <h1>{product.MainTitle}</h1>
                    <p>{product.SecondTilte}</p>
                    <span className="price">${product.price}<button onClick={onAdd} className="btn">Add To Cart</button></span>
                    
                    </div>
  );
});
export default ProductCard;