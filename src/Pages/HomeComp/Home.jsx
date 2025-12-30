import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import Sidebar from '../../Components/Sidebar/Sidebar'
import HeroSection from '../../Pages/HomeComp/HeroSection/HeroSection'
import Collections from './Collection/Collections'
import LatestBlog from './LatestBlog/LatestBlog'
import { motion } from "framer-motion"
import './Home.css'

const Home = () => {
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
      <div className='heroo'>
          <HeroSection />
      </div>

      {/* Second Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }} // Starts invisible and 20px below its final position
        whileInView={{ opacity: 1, y: 0 }} // Animated state (when visible)
        viewport={{ once: true, amount: 0.2 }} // Trigger animation only once when 20% of the component is visible
        transition={{ duration: 1.0 }}   // Sets the animation duration
      >
        <div className='collectss'>
          <Collections />
        </div>
      </motion.div>

      {/* Third Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }} // Starts invisible and 20px below its final position
        whileInView={{ opacity: 1, y: 0 }} // Animated state (when visible)
        viewport={{ once: true, amount: 0.2 }} // Trigger animation only once when 20% of the component is visible
        transition={{ duration: 1.0 }}   // Sets the animation duration
      >
        <div className='latests'>
          <LatestBlog />
        </div>
      </motion.div>

      {/* Fourth Section */}
      <div className='latests'>
        <Footer />
      </div>
    </div>
  )
}

export default Home