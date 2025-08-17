import './App.css'
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import Cart from './Pages/Cart'
import Login from './Pages/Login'
import Product from './Pages/Product'
import Footer from './Components/Footer/Footer'
import mens_banner from '../src/assets/mens_banner.jpeg'
import kids_banner from '../src/assets/kids_banner.jpg'
import womens_banner from '../src/assets/wbanner.webp'



function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<ShopCategory banner=
          {mens_banner} category="mens"/>}/>
          <Route path='/womens' element={<ShopCategory banner={womens_banner}
          category="womens"/>}/>
          <Route path='/kids' element={<ShopCategory banner=
          {kids_banner} category="kids"/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path=':productid' element={<Product/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
      
    </>
  )
}

export default App
