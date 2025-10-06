import React from 'react'
import "./pages.css"

import { MdPhoneAndroid } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import Homesilick from './Homesilick';
const Home = () => {
  const navigate=useNavigate()
  const handleClick=()=>{
      navigate("/product")
  }
  return (
    < >
      <section className='home'>
        <div className="home-det">
          <h1 ><MdPhoneAndroid className="icon" /> Anand's Mobile</h1>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex veniam illum neque fugit. Aut deleniti fuga totam id quis dolorem.</p>
          <button onClick={handleClick}>Shop Now!</button>
        </div>

         <div className="image">
          <Homesilick/>
          </div>
        
     
      </section>


    </>
  )
}

export default Home