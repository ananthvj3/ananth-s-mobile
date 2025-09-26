import React from 'react'
import { useLocation } from 'react-router-dom'
import SimpleSlider from './Slide'
import Button from './Button'

const Details = () => {
    const location = useLocation()
    const productData = location.state || []
    console.log(productData)
    return (
        <>
            <section className="product-details">
                <figure>
                    <SimpleSlider img={productData?.item?.image} />
                    <figcaption>
                        <table>
                            <tbody>
                                <tr>
                                    <th>Name:</th>
                                    <td>{productData?.item?.brand}</td>
                                </tr>
                                 <tr>
                                    <th>Model:</th>
                                    <td>{productData?.item?.model}</td>
                                </tr>
                                <tr>
                                    <th>Price:</th>
                                    <td>${productData?.item?.price}</td>
                                </tr>
                                <tr>
                                    <th>Ram:</th>
                                    <td>{productData?.item?.ram_gb}</td>
                                </tr>
                                <tr>
                                    <th>Storage:</th>
                                    <td>{productData?.item?.storage_gb}</td>
                                </tr>
                                <tr>
                                    <th>Color:</th>
                                    <td>{productData?.item?.color}</td>
                                </tr>
                                <tr>
                                    <th>Rating:</th>
                                    <td>{productData?.item?.rating}</td>
                                </tr>
                                <tr>
                                    <th>Available:</th>
                                    <td style={{
                                        color: productData?.item?.inStock ? "green" : "red"
                                        }}>
                                        {productData?.item?.stock}
                                    </td>
                                </tr>
                                <tr>
                                    <th>Description:</th>
                                    <td>{productData?.item?.description}</td>
                                </tr>
                                <tr style={{padding:"10px"}}>
                                    <td><Button text={"Add to Cart"}/></td>

                                    <td><Button text={"Buy Now" } /></td>

                                    
                                </tr>
                               
                                
                            </tbody>
                        </table>
                        
                    </figcaption>
                </figure>
            </section>
        </>
    )
}

export default Details