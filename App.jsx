import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './headercomponent/Header';
import { Box } from '@mui/material';
import Footer from './footercomponent/Footer';

const App = () => {
  return (
   <>
      <Header/>
      {/* Push content below fixed AppBar */}
      <Box sx={{ mt: "60px", p: 0 }}>
        <Outlet />
      </Box>
      <Footer/>
    </>
  )
}

export default App
