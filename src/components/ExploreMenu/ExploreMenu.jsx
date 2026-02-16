import React from 'react'
import "./ExploreMenu.css"
import { menu_list } from '../../assets/frontend_assets/assets'
const ExploreMenu = ({categories,setCategories}) => {
  const handleClick = (e,name) => {
    if(name === categories) setCategories("All");
    else
    setCategories(name);
  }
  return (
    <div id='ExploreMenu' className='ExploreMenu'>
        <div className="text">
            <h2>Explore The Menu</h2>
            <p>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your craving and elevate your dining experience. one delicious meal at a time</p>
        </div>
        <div className="menuItems">
            {menu_list.map((item, index) => (
                menu_list.length <= 0 ? <p>There is no Catogories availabel</p> : <div onClick={(e) => handleClick(e, item.menu_name)} key={index}><img className={categories === item.menu_name ? 'active' : ''} src={item.menu_image} alt="" /> <p>{item.menu_name}</p></div> 
            ))}
        </div>

        <hr />
    </div>
  )
}

export default ExploreMenu
