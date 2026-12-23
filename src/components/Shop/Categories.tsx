import { useState } from "react";

const Categories = ()=>{
    const [listDisplay ,setListDisplay] = useState('');
    return(
        <div className="Categories">
            <h2 style={{cursor:"pointer"}} onClick={()=>{
                setListDisplay(listDisplay === 'none'? '':'none')
            }} >Categories<i style={{cursor:"pointer"}} className="fa-solid fa-caret-down drop-down-cat"></i></h2>
        <ul style={{display:listDisplay}} className="list">
      <li>Shirts</li>
      <li>Trousers</li>
      <li>Outerwear</li>
      <li>Footwear</li>
      <li>Accessories</li>
    </ul>
        </div>
    )
}
export default Categories;