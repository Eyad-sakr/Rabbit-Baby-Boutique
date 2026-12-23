import Shop from './Pages/Shop'
import Home from './Pages/Home'
import Cart from './components/cart/Cart'
import Product from './Pages/Product'
import Collections from './Pages/Collections'
import './styles/App.css'
import { Routes, Route } from "react-router-dom";
import Login from './Pages/Login'
import Register from './Pages/Register'

function App() {  
  return(
   <div id="NOX-Body">
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Shop' element={<Shop/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<Product/>}/>
        <Route path='/collections' element={<Collections/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Register' element={<Register/>}/>
      </Routes>
    </div>
    )
  
}

export default App
