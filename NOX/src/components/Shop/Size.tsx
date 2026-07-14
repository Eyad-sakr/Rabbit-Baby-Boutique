import { useState } from "react";
const SizeChart = ()=>{
    const [listDisplay ,setListDisplay] = useState('');
    return(
        <div className="Size">
        <h2 style={{cursor:"pointer"}} onClick={()=>{
                setListDisplay(listDisplay === 'none'? '':'none')
            }}>Size <i className="fa-solid fa-caret-down drop-down-size"></i></h2>
        <div style={{display:listDisplay}} className="SizeButton">
        <button>Xs</button>
        <button>S</button>
        <button>M</button>
        <button>L</button>
        <button>XL</button>
        <button>XXL</button>

        </div>
    </div>
    )
}
export default SizeChart;