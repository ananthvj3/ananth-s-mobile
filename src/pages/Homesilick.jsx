import React from 'react'
import Slider from "react-slick";
import image1 from "../images/samsung.jpg";
import image2 from "../images/iphone.jpg";
import image3 from "../images/realme.jpg";
import image4 from "../images/iqoo.jpg";
import "./pages.css"

const images = [
  image1,
  image2,
  image3,
  image4,
]

const Homesilick = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <>
      <Slider {...settings}>
        {images?.map(list => (
          <div className="home-img">
            <img src={list} alt="Mobile" />
          </div>

        ))}
      </Slider>

    </>
  )
}

export default Homesilick