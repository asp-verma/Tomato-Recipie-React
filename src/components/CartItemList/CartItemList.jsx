import React, { useState } from 'react'
import './CartItemList.css'
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import cart from '../../pages/Cart/Cart';
import CartTotal from '../CartTotal/CartTotal';
const CartItemList = () => {
    const { cartItems, food_list, removeFromCart } = useContext(StoreContext);
    const cartList = []
    for (const key in cartItems) {
        cartList.push(food_list[key - 1]);
    }

    return (
        <div className="cart-list-container">
            <div className="cart-list-header">
                <p>Item</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>

            {cartList.map((item, index) => (
                cartItems[item._id] ? (
                    <div className="cart-list-row" key={index}>
                        <div className="cart-item-img">
                            <img src={item.image} alt={item.name} />
                        </div>
                        <p>{item.name}</p>
                        <p>₹{item.price}</p>
                        <p>{cartItems[item._id]}</p>
                        <p>₹{item.price * cartItems[item._id]}</p>
                        <button onClick={() => removeFromCart(item._id)}>-</button>
                    </div>
                ) :null
            ))}
        </div>

    )
}

export default CartItemList
