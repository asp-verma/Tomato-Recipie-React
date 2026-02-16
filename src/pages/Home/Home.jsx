import React, { useState } from 'react'
import "./Home.css"
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import TopDishes from '../../components/TopDishes/TopDishes'
import Footer from '../../components/Footer/Footer'
import MobileApp from '../../components/MobileApp/MobileApp'


const Home = () => {
  const [categories, setCategories] = useState("All")
  return (
    <div className='home'>
      <Header/>
      < ExploreMenu categories = {categories} setCategories ={setCategories}/>
      <TopDishes categories = {categories} setCategories ={setCategories}/>
      <MobileApp/>
    </div>
  )
}

export default Home
