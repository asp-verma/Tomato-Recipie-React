import React, { useContext } from 'react'
import './CartTotal.css'
import { StoreContext } from '../../context/StoreContext'
import { Link } from 'react-router-dom'
const CartTotal = () => {
const {TotalCost} = useContext(StoreContext)

  return (
    <div className='cartTotal'>
        <div className="cartTotal-left">
            <h1>Cart Total</h1>
        <div className="subTotal">
            <p>Subtotal</p>
            <p>${TotalCost}</p>
        </div>
        <div className="deliveryCharges">
            <p>Delivery Charges</p>
            <p>{TotalCost === 0 ? "$0" : "$2"}</p>
        </div>
        <div className="cartTotal-Total">
            <p>Total</p>
            <p>{TotalCost === 0 ? "$0" : `$${TotalCost+2}`}</p>
        </div>
        <Link to={'/placeOrder'} ><button >PROCEED TO CHECKOUT</button></Link>
        </div>

        <div className="cart-right">
            <p>If you have a promo code, Enter it here</p>
            <div>
            <input placeholder='promo code' type="text" name="promo" id="promo" />
            <button>Submit</button>
            </div>
        </div>
        
    </div>
    
  )
}

export default CartTotal
