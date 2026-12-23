import Header from "../components/Header/Header"
import Hero from "../components/Hero/Hero"
import Featured from "../components/Featured-collections/Featured"
import BestSeller from "../components/best-seller/Best-Seller"
import Footer from "../components/Footer/Footer"
import {  useRef } from "react"

const Home =()=>{
    const BestSellerRef =useRef<HTMLDivElement>(null);
    const scrollToBestSeller =():void=>{
        BestSellerRef.current?.scrollIntoView  ({ behavior: "smooth" })
    }
    
    return(<>
    <Header/>
    <Hero onShopNow={scrollToBestSeller}/>
    <Featured/>
    <BestSeller ref={BestSellerRef}/>
    <Footer/>
    </>
        

       
    )
}
export default Home;