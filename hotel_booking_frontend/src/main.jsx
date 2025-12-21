import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, Router, RouterProvider} from 'react-router-dom'
import Login from './components/pages/Login.jsx'
import Layout from './components/reusable/Layout.jsx'
import Registration from './components/pages/Registration.jsx'
import OwnerLayout from './components/owner/common/OwnerLayout.jsx'
import OwnerHomePage from './components/owner/OwnerHomePage.jsx'
import Dashboard from './components/owner/pages/OwnerDashboard.jsx'

let router = createBrowserRouter([
  {
    path:'/',
    element:<Layout />,
    children:[
      {
        index:true,
        element:<App />
      },
      {
    path:"/login",
    element:<Login />
  },{
    path:"/signup",
    element:<Registration />
  }
    ]
  },
  {
    path:'/owner',
    element:<OwnerLayout />,
    children:[
      {
        index:true,
        element:<OwnerHomePage />
      },
      {
        path:"dashboard",
        element:<OwnerDashboard />
      }
    ]
    
  }
  
])



  




createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}>
   </RouterProvider>
  </StrictMode>,
)
