import React, { useState } from 'react'

const Checkout = () => {
  
  const handleSubmit=()=>{
    alert("Order Confirmed")

  }
  return (
    <>
      <section className='checkout'>
          <div className="costomer-information">
            <form onSubmit={handleSubmit} action="" className="costomer-form">
              <h className="personal-head">Personal Information</h>
            <input type="text" placeholder='Your Name' required />
            <input type="email" placeholder='Your Email' required />
            <input type="text" placeholder='city' required />
            <input type="text" placeholder='state' required />
            <textarea name="address" id="" placeholder='Address' required></textarea>
            <button  type=" submit" className='checkouts-btn'>Checkout</button>
            </form>
          </div>
      </section>
    </>
  )
}

export default Checkout