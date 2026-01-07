import React from 'react'
import SecondNavbar from '../components/SecondNavbar'
import { Outlet } from 'react-router-dom'
import Footer from '../footercomponent/Footer'

const Discoverpaage = () => {
  return (
    <>
      <SecondNavbar/>
      <Outlet/>
       {/* <Footer/> */}
    </>
  )
}

export default Discoverpaage