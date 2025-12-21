import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, Router, RouterProvider} from 'react-router-dom'
import Login from './components/pages/Login.jsx'
import Layout from './components/reusable/Layout.jsx'
import Registration from './components/pages/Registration.jsx'

let router = createBrowserRouter([
  {
    path:'/',
    Component:Layout,
    children:[
      {
        path:"/",
        Component:App
      },
      {
    path:"/login",
    Component:Login
  },{
    path:"/signup",
    Component:Registration
  }
    ]
  },
  
])



  




createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}>
   </RouterProvider>
  </StrictMode>,
)
