import React from 'react'
import { useContext } from 'react';
import "./Cart.css"
import CartItemList from '../../components/CartItemList/CartItemList'
import CartTotal from '../../components/CartTotal/CartTotal';
const cart = () => {

  return (
    <div>
        <CartItemList/>
        <CartTotal/>
    </div>
  )
}

export default cart
