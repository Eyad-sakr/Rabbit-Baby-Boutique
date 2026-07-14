import { DummyDatatypes } from "../../data/Products";
import { useCart } from "../../hooks/useCart";
import ProductCard from "./productcard";
 import toast from "react-hot-toast";
interface productsprop{
    products:DummyDatatypes[];
}
const ProductList = ({products}:productsprop)=>{
    const {addItem} = useCart()
    return(
        <>
        {products.map((Product:DummyDatatypes)=>{
            return(
                <ProductCard  key={Product.id}
          product={Product}
          onAdd={() => {
             addItem(Product);
            toast.success("Added to cart!");}} />
                
            )
          

        })}

        </>
    )

}
export default ProductList ;