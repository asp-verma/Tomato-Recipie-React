import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import LoginPopup from './components/LoginPopup/LoginPopup'
import Footer from './components/Footer/Footer'

function App() {
  const [showLogin,setShowLogin] = useState(false);
  return (
    <>
    {showLogin ? <LoginPopup setShowLogin={setShowLogin}/> : <></>}
    <div className="app">
    <Navbar setShowLogin={setShowLogin}></Navbar>
    <Routes>
      < Route path='/' element = {<Home/>}></Route>
      < Route path='/cart' element = {<Cart/>}></Route>
      < Route path='/placeOrder' element = {<PlaceOrder/>}></Route>
    </Routes>
    <Footer/>
    </div>
    </>
  )
}

export default App
