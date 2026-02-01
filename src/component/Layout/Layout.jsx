import React from 'react'
import Appnavbar from '../Navbar/Appnavbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <Appnavbar />
      <main style={{ minHeight: '80vh' , paddingTop: '60px'}}>
        <div className="container-fluid p-0">
          <Outlet /> 
        </div>
      </main>
      <Footer />
    </>
  )
}