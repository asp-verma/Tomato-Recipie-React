import React from 'react'
import './MobileApp.css'
import '../Footer/Footer.css'
import { assets } from '../../assets/frontend_assets/assets'
const MobileApp = () => {
    return (
        <div className='mobileApp'>
            <h1 className="fotter-text">
                For Better Experience Download
                Tomato App
            </h1>
            <div id='Footer-buttons' className="Footer-buttons">
                <img src={assets.play_store} alt="" />
                <img src={assets.app_store} alt="" />
            </div>
        </div>
    )
}

export default MobileApp
