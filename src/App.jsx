import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Product from './pages/Product'
import Contact from './pages/Contact'
import './App.css'
import Mobile from './common/Mobile'
import Tablet from './common/Tablet';
import Datails from './components/Details'
import Checkout from './pages/Checkout'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />

        },
        {
          path: "product",
          element: <Product />,
          children:[
            {
              index:true,
              element:<Mobile/>
            },
            {
              path:"tablet",
              element:<Tablet/>
            }

          ]
        },
        {
          path: "contact",
          element: <Contact />

        },
      {
        path:"details",
        element:<Datails/>
      },
      {
        path:"checkout",
        element:<Checkout/>
      }
      ]
    }


  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App