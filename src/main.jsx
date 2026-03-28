import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './assets/componets/Home.jsx'
import Login from './assets/componets/Login.jsx'
import Protected from './assets/componets/Protected.jsx'
import Store from './assets/componets/Store.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ContextProvider from './assets/Context/Contextapi.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        path:'',
        element:<Home/>
      },
      {
        path:'/store',
        element:<Protected>
          <Store/>
        </Protected>
      },
      {
        path:'/login',
        element:<Login/>
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextProvider>
      <RouterProvider router={router}/>
    </ContextProvider>
  </StrictMode>,
)
