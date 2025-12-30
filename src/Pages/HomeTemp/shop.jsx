import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import Sidebar from '../../Components/Sidebar/Sidebar'
import Hero from '../../Pages/HomeTemp/Hero/Hero'
import { motion } from "framer-motion"
import './shop.module.css'

const Shop = () => {
  return (
    <div className='homeContainer'>
      {/* 1st Section*/}
      <div className="info_bar justify-center items-center w-full ">
        <p className="info text-center">Some text here</p>
      </div>
      <div className='z-20 '>
          <Navbar />
      </div>
      {/* 1st Section*/}
      <div className='heroo flex flex-col justify-center items-center mt-[30px]'>
          <Hero />
      </div>
    </div>
  )
}

export default Shop