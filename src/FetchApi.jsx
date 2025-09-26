import React, { useEffect, useState } from 'react'
import axios  from "axios";
import GlobalContext from './GlobalContext';


const FetchApi = ({children}) => {
    const [mobile,setMobile]=useState([]);
    const [tablet,setTablet]=useState([]);

    const [cart, setCart] = useState(() => {
      const savedItem = localStorage.getItem("cart")
      return savedItem ? JSON.parse(savedItem) : []
    })

    useEffect(()=>{
       const fetchData=async()=>{
        try {
            const res=await axios.get("/data.json");
            setMobile(res.data?.mobiles);
            setTablet(res?.data?.tablets);
            
        } catch (err) {
            console.log(err)
        }
       };
       fetchData();
    },[])

    useEffect(() => {
      localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])
   
  return (
    <>
    <GlobalContext.Provider value={{mobile,tablet, cart, setCart} }>
        {children}
    </GlobalContext.Provider>
    </>
  )
}

export default FetchApi