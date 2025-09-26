import React, { useContext } from 'react'
import GlobalContext from '../GlobalContext'
import Card from '../components/Card'

const Mobile = () => {
    const {mobile} = useContext(GlobalContext)
    // console.log(mobile)
  return (
    < >
    <Card productData={mobile}/>
    
    </>
  )
}

export default Mobile