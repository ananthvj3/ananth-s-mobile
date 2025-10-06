import React from "react";
import Slider from "react-slick";
import "./card.css";

export default function SimpleSlider({ img }) {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        
    };

    console.log(img)
    return (
        <Slider {...settings}>
            {img.map(item => (
                <div className="details-img">
                    <img src={item.img} alt="" />
                </div>
            ))}
        </Slider>
    );
}