import Header from "../components/Header/Header";
import ProductList from "../components/Products/Products";
import { useEffect, useState } from 'react'
import AsideBar from "../components/Shop/AsideBar";
import Footer from "../components/Footer/Footer";
import { DummyData, DummyDatatypes } from "../data/Products";
import { ClipLoader } from "react-spinners";
const Shop = () => {
  const [products, setProducts] = useState<DummyDatatypes[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getData = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setProducts(DummyData.slice(0, 8));
      setIsLoading(false);
    };
    getData();
  }, []);

  return (
    <>
      <Header />
      <div className="shop">
        <div className="main-heading">Shop Our Collection</div>
        <AsideBar />
        <div className="shop-card-con">
          {isLoading ? <div className="loading-container">
    <ClipLoader color="#6B0F1A" size={50} />
  </div> : <ProductList products={products} />}
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Shop