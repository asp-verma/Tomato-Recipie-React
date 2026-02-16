import React, { useContext } from 'react'
import "./PlaceOrder.css"
import { set, useForm } from 'react-hook-form'
import CartTotal from '../../components/CartTotal/CartTotal'
import { StoreContext } from '../../context/StoreContext'
import { Link } from 'react-router-dom'

const PlaceOrder = () => {
  const { TotalCost } = useContext(StoreContext)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = (data) => console.log(data)


  return (
    <div className='PlaceOrder'>
      <div className="PlaceOrder-left">
        <h2>Delivery Information</h2>
        <form onSubmit={handleSubmit(onSubmit)} >
          <div className="name"><input {...register("firstName", { required: true })} type="text" placeholder='First Name' />
            <input {...register("lastName", { required: false })} type="text" placeholder='Last Name' />
          </div>
          <input {...register("email", { required: true })} type="email" placeholder='Your Email' />
          <input {...register("street", { required: true })} type="street" placeholder='Street' />
          <div className="stateCity">
            <input {...register("state", { required: true })} type="state" placeholder='State' />
            <input {...register("city", { required: true })} type="city" placeholder='City' />
          </div>

          <div className="zipCodeCountry">
            <input {...register("zipCode", { required: true })} type="zipCode" placeholder='Zip Code' />
            <input {...register("country", { required: true })} type="country" placeholder='Country' />
          </div>
          <input {...register("Phone", { required: true, minLength: { value: 10, message: "Mobile number is less than 10 digits" }, maxLength: { value: 10, message: "Mobile number exceeding from 10 digits" } })} type="Phone" placeholder='Phone' />
          {errors.Phone && <p className='error'>{errors.Phone.message}</p>}
          <button type='submit' >place</button>
        </form>
      </div>

      <div className="PlaceOrder-right">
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
            <p>{TotalCost === 0 ? "$0" : `$${TotalCost + 2}`}</p>
          </div>
          <Link to={'/placeOrder'} ><button >PROCEED TO PAYMENT</button></Link>
        </div>
      </div>
    </div>
  )
}

export default PlaceOrder
