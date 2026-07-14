import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import MainHeading from "../components/Collection/MainHeading";
import CollectionsProducts from "../components/Collection/CollectionsProducts";
function Collections() {
  return (
    <>
    <Header/>
    <div className="Collections">
        <MainHeading/>
        <div className="Collections-card-con">
         <CollectionsProducts />
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default Collections