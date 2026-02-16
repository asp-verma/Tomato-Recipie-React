import React, { useState } from 'react'
import "./TopDishes.css"
import { food_list } from '../../assets/frontend_assets/assets'
import {assets} from '../../assets/frontend_assets/assets'
import FoodItem from '../FoodItem/FoodItem'

const TopDishes = ({categories,setCategories}) => {
    let displayFoodList = food_list.filter((item)=>{
        if(categories === "All") return item;
        return item.category === categories;
    })

  return (
    <div className='TopDishes'>
      <h2>Top dishes near you</h2>
      <div className="food_list">
        {displayFoodList.map((item,index)=>{
        return (food_list.length <=0 ? <p key={item._id}>There is no food available</p> :
        <FoodItem key={item._id} id={item._id} name ={item.name} category={item.category} description={item.description} image={item.image} price={item.price} />
        )
      })}
      </div>
      

    </div>
  )
}

export default TopDishes
