import React, { useContext, useMemo, useState } from 'react'
import "./Navbar.css";
import GlobalContext from '../GlobalContext';
import { useNavigate } from 'react-router-dom';
const Cart = ({ setIsOpen }) => {
    const {cart, setCart} = useContext(GlobalContext)
    const navigate=useNavigate()
    const handleClick=()=>{
        setIsOpen(null)
        navigate("/checkout")
    }

    const handleIncrease = (name) => {
        setCart(prev => prev.map(item => item.model === name ? {...item, qty:(item.qty || 1) + 1} : item))
    }

    const handleDecrease = (name) => {
        setCart(prev => prev.map(item => item.model === name ? {...item, qty: (item.qty || 1) - 1}: item))
    }

    const totalPrice = useMemo(() => {
       return cart.reduce((acc, cur) => acc + (cur.price || 0) * (cur.qty || 1) * 88.5, 0)
    })

    const handleDelete = (id) => {
        setCart(prev => prev.filter(item => item.id !== id))
    }


    
    return (
        <>
            <section className="cart">
                <div>
                    <button onClick={() => setIsOpen(null)} className='close-btn'>x</button>
                </div>
                <div>
                    <h2>Cart Item</h2>
                    <h2>₹{totalPrice.toFixed(2)}/-</h2>
                </div>
                <section className="table-container">
                    <table>
                        <tbody>
                            {cart.map(item => (
                                <tr>
                                    <td>
                                        <figure className="img-container">
                                            <img src={item.image[0]?.img} alt="" />
                                        </figure>
                                    </td>
                                    <td >
                                        <p>{item?.model}</p>
                                        <div>
                                            <button onClick={() => handleIncrease(item.model)}>+</button>
                                            <span>{item.qty || 1}</span>
                                            <button onClick={() => handleDecrease(item.model)}>-</button>
                                        </div>
                                    </td>
                                    <td>
                                        <p>₹ {(item?.qty || 1)*item?.price * 88.5}</p>
                                    </td>
                                    <td>
                                        <button onClick={() => handleDelete(item.id)} className='delete-btn'>X</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
                <div className="checkout-btn">
                    <button onClick={handleClick}>Checkout</button>
                </div>
            </section>
        </>
    )
}

export default Cart