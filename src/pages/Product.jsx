import React from 'react'
import { NavLink, Outlet } from "react-router-dom";
import "./pages.css";



const Product = () => {
  return (
    <>
      <nav className='product-menu'>
        <ul>
          <li>
            <NavLink
            to={"/product"}
            end
            className={({isActive})=>(isActive  ? "active":"")}
            > Mobile</NavLink>
           
          </li>
          <li>
            <NavLink
            to={"/product/tablet"}
            className={({isActive})=>(isActive ? "active":"")}
            >Tablet</NavLink>
            
          </li>
        </ul>
      </nav>
      <Outlet/>
    </>
  )
}

export default Product