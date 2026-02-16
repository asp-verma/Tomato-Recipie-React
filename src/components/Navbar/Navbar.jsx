import React, { createContext, useContext, useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import "./Navbar.css"
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';


const Navbar = ({ setShowLogin }) => {
    const {TotalCost} = useContext(StoreContext);
    const [option, setOption] = useState("Home");
    return (
        <div id='Navbar' className='Navbar'>
            <Link to={'/'}><img src={assets.logo} alt="" className="logo" /></Link>
            <ul className='options'>
                <Link to={'/'} onClick={() => setOption("home")} className={option === "home" ? "Active" : ""}>home</Link>
                <a href='#ExploreMenu' onClick={() => setOption("menu")} className={option === "menu" ? "Active" : ""} >menu</a>
                <a href='#Footer-buttons' onClick={() => setOption("mobile app")} className={option === "mobile app" ? "Active" : ""} >mobile app</a>
                <a href='#Fotter-bottom-container' onClick={() => setOption("contact us")} className={option === "contact us" ? "Active" : ""} >contact us</a>
            </ul>
            <div className="otherOptions">
                <img src={assets.search_icon} alt="" />
                <div className="basket">
                    <div className={TotalCost ? "dot" : "dot hidden"} ></div>
                    <Link to={'/cart'}><img src={assets.basket_icon} alt="" /></Link>
                </div>
                <button onClick={() => setShowLogin(true)} >sign in</button>
            </div>

        </div>
    )
}

export default Navbar





