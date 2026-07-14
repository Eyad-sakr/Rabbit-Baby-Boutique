import Categories from "./Categories";    
import SizeChart from "./Size";
    const AsideBar = ()=>{
        return(
            <aside className="shop-sidebar">
            <h3>Filters</h3>
            <Categories/>
            <SizeChart/>
        
    </aside>
        )
    }
    export default AsideBar;