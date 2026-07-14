import { useParams } from "react-router-dom"
import { useCart } from "../hooks/useCart";
import { DummyData } from "../data/Products";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function Product() {
    const { id } = useParams();
    const {addItem}=useCart();
    const product =DummyData.find((item)=> item.id === Number(id));
    if (!product) return (
  <>
    <Header />
    <div style={{ textAlign: 'center', padding: '100px' }}>
      <h2>Product not found</h2>
      <Link to="/Shop">Back to Shop</Link>
    </div>
    <Footer />
  </>
);
  return (<>
  <Header/>
  <div className="product-details">
<div className={`product-images ${product.videourl ? 'has-video' : ''}`}>
    <img src={product.Imgurl2} alt="" />
    <img src={product.ImgUrl} alt="" />
    {product.videourl && (
        <video autoPlay loop muted src={product.videourl} />
    )}
</div>

  <div className="product-info">
    <span className="main">{product.MainTitle}</span>
    <span className="second">{product.SecondTilte}</span>
    <span className="price">${product.price}</span>
    <button type="button" onClick={()=>{addItem(product),
      toast.success("Item Add Succssfully")
    }}>Add to Cart</button>
  </div>

</div>
    <Footer/>
    </>
  )
}

export default Product