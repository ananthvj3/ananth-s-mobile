import React, { useContext, useState } from 'react'
import "./card.css"

import { useNavigate } from 'react-router-dom'
import GlobalContext from '../GlobalContext'

const Card = ({ productData }) => {
    
    const {setCart} = useContext(GlobalContext)
    const navigate = useNavigate();
    const handleData = (item) => {
        navigate("/details", { state: { item } });
    }

    const handleCart = (item) => {
        setCart(prev => {
            const existCart = prev.find(p => p.model === item.model)

            if(existCart){
                return prev
            }
            else {
                alert("Cart Added Successfully!")
                return [...prev, item];
            }
        })
    }
    return (
        <>
            <section className='grid-card'>
                {productData <= 0 ? (
                    <p style={{ textAlign: "center", gridColumn: "span 4" }}>
                        Loading.....
                    </p>
                ) : (
                    productData?.map((item) => (
                        <figure>
                            <div className="img-container">
                                <img src={item.image[0].img} alt="" />
                            </div>
                            <figcaption>
                                <table>
                                    <tbody>
                                        <tr>
                                            <th>Name: </th>
                                            <td>{item.brand}</td>
                                        </tr>
                                        <tr>
                                            <th>Model:</th>
                                            <td>{item.model}</td>
                                        </tr>
                                        <tr>
                                            <th>Price:</th>
                                            <td>${item.price}</td>
                                        </tr>
                                        <tr>
                                            <th>Availablity:</th>
                                            <td
                                                style={{ color: item.inStock ? "green" : "red" }}>
                                                {item.stock}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><button
                                               
                                                onClick={() => handleCart(item)}
                                                className='add-to-cart'
                                            >Add to Cart </button></td>
                                            <td><button
                                                
                                                onClick={() => handleData(item)}
                                                className='view-datails'
                                            >View Details</button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </figcaption>
                        </figure>
                    ))
                )
                }

            </section>
        </>
    )
}

export default Card