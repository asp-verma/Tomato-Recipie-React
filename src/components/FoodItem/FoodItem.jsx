import React, { useContext, useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import "./FoodItem.css"
import { StoreContext } from '../../context/StoreContext';

const FoodItem = ({ id, name, category, description, image, price }) => {
    const [itemCount, setItemCount] = useState(0);
    const {cartItems,addToCart,removeFromCart} = useContext(StoreContext);
    return (
        <div>
            <div className='Card' key={id} >
                    <img className='img' src={image} alt="" />
                <div className="imgContainer">
                {
                    cartItems[id] ? <div className="count">
                        <img className='addGreen' onClick={() => addToCart(id)} src={assets.add_icon_green} alt="" />
                        <p>{cartItems[id]}</p>
                        <img className='removeRed' onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="" />
                    </div> : <img className='addWhite' onClick={() => addToCart(id)} src={assets.add_icon_white} alt="" />
                }
                </div>
                <div className="name">
                    <h3>{name}</h3>
                    <img src={assets.rating_starts} alt="" />
                </div>
                <p>{description}</p>
                <h2>{`${price}$`}</h2>
            </div>
        </div>
    )
}

export default FoodItem
