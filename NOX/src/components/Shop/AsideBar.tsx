import Categories from "./Categories";    
import SizeChart from "./Size";
    const AsideBar = ()=>{
        return(
            <div className="shop-sidebar">
            <h3>Filters</h3>
            <Categories/>
            <SizeChart/>
        
    </div>
        )
    }
    export default AsideBar;