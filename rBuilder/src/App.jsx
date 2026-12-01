import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import ProductDetails from './Pages/ProductDetails'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'
import Auth from './Pages/Auth'
import About from './Pages/About'
import Pnf from './Pages/Pnf'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { ToastContainer } from 'react-toastify'

function App() {
  // pages : Home, Shop, ProductDetails, Wishlist, Cart, Checkout, Login/Register, About, Page not found
  // components : Header, Footer, ArtworkCard
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/artwork/:id' element={<ProductDetails />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/about' element={<About />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>
      <Footer />
      <ToastContainer position="top-center" theme="colored" autoClose={2500} />
    </>
  )
}

export default App
