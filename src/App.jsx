import React from 'react'

import { BrowserRouter , Routes , Route } from 'react-router-dom';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Navbar from './components/navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import ShoppingCartProvider from './components/ShoppingCartContext';
import AboutUs from './pages/AboutUs';


const App = () => {
  return (
    <>
    <ShoppingCartProvider >

    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route  path='/' element={<Products/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/product-details/:id' element={<ProductDetails/>}/>
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/about-us" element={<AboutUs/>} />
      <Route path="/cart" element={<Cart/>} />
    </Routes>
    </BrowserRouter>
    </ShoppingCartProvider>
    </>
  )
}

export default App
