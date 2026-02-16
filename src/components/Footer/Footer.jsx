import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import "./Footer.css"
const Footer = () => {
    return (
        <div className='Fotter'>
            
            <div id='Fotter-bottom-container' className='Fotter-bottom-container'>
                <div className="Fotter-bottom">
                    <div className="Fotter-bottom-left">
                        <img src={assets.logo} alt="" />
                        <p>Welcome to Tomato, your ultimate solution for fast and reliable food ordering and delivery! Our application is designed to connect food enthusiasts with their favorite restaurants and provide a seamless ordering experience. With Tomato, you can explore a wide variety of cuisines, customize your orders, and enjoy fast deliveries right to your doorstep</p>
                        <div className="Fotter-bottom-left-buttons">
                            <img src={assets.facebook_icon} alt="" />
                            <img src={assets.twitter_icon} alt="" />
                            <img src={assets.linkedin_icon} alt="" />
                        </div>
                    </div>

                    <div className="Fotter-bottom-right">
                        <div className="right-left">
                            <h3>Company</h3>
                            <p>About Us</p>
                            <p>Contact Us</p>
                            <p>Careers</p>
                            <p>Blog</p>
                        </div>
                        <div className="right-right">
                            <h3>Support</h3>
                            <p>Help Center</p>
                            <p>Privacy Policy</p>
                            <p>Terms of Service</p>
                            <p>FAQs</p>
                        </div>
                    </div>
                </div>
                <hr />
                <p className="Fotter-text">© 2023 Tomato. All rights reserved.</p>
            </div>


        </div>
    )
}

export default Footer
