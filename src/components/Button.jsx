import React from 'react'
import styled from "styled-components"
const Button = ({text,py,px,textColor,bgColor,onClick}) => {
    const Button = styled.button`
    width: 100%;
    padding: ${py || "10px"} ${px || "20px"};
    background-color: ${bgColor || "#000"};
    color: ${textColor || "#fff"};
    border: none;
    outline: ${bgColor || "#000"} solid 0px;
    border-radius: 7px;
    cursor: pointer;

    &:hover {
      color: ${bgColor || "#000"};
      background-color: ${textColor || "#fff"};
    }
  `;
  return (
   <>
    <Button onClick={onClick}>{text}</Button>
   </>
  )
}

export default Button