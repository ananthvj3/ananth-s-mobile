import React, { useState } from 'react'
import { NavLink } from "react-router-dom";

import "./Navbar.css"
import { FaCartShopping } from "react-icons/fa6";
import Cart from './Cart';

const Navbar = () => {
   const [isOpen,setIsOpen]=useState(null);
  return (
   
    <>
      <header>
        <div className='logo'>
          <h1>ANAND</h1>
        </div>
        <nav>
          <ul>
            <li><NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? "active-menu" : "")}
            >
              Home
            </NavLink></li>

            <li><NavLink
              to={"/product"}
              className={({ isActive }) => (isActive ? "active-menu" : "")}
            >
              Product
            </NavLink></li>

            <li><NavLink
              to={"/contact"}
              className={({ isActive }) => (isActive ? "active-menu" : "")}
            >
              Contact
            </NavLink>
            </li>
            
          </ul>
         
        </nav>
         <FaCartShopping  className='cart-icon' onClick={()=> setIsOpen(!isOpen)}/>

          {isOpen && <Cart setIsOpen={setIsOpen}/>}
      </header>

    </>
  )
}

export default Navbar