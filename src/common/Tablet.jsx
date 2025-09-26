import React, { useContext } from 'react'
import GlobalContext from '../GlobalContext'
import Card from '../components/Card';


const Tablet = () => {
  const {tablet}=useContext(GlobalContext)
  return (
    <>
      <Card productData={tablet}/>
    </>
  )
}

export default Tablet