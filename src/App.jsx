import React from 'react'
import Navbar from './assets/componets/Header'
import Footer from './assets/componets/Footer'
import {Outlet} from 'react-router-dom'

function App() {

  return (
    <div>
      <Navbar />
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default App