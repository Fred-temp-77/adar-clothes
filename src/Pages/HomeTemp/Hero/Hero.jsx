import React from 'react'
import { useState } from 'react'
import styles from './Hero.module.css'
import w1 from '../../../assets/images/w1.png'
import Modal from 'react-bootstrap/Modal';

const Hero = () => {
  const [isWomOpen, setIsWomOpen] = useState(false)
  const handleShow = () => setIsWomOpen(true);
  const handleClose = () => setIsWomOpen(false);

  return (
    <div className='hero'>
        <div className='relative hero-content flex justify-center items-center gap-0 '>
          <button onClick={handleShow} className={ `flex justify-center items-center ${styles.box1} ${styles.wom}` }>Women</button>
            {isWomOpen && (
              <div onClick={handleClose} className={`${styles.modalOverlay}`}>
                <div className={`z-30 absolute w-[700px] h-[700px] top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex justify-center items-center gap-0 bg-[#FFEE98] rounded-lg `}>
                  <img src={w1} alt='picture' className='h-full w-full object-contain '/>
                  <p className='bg-white text-[20px] py-[20px] px-[10px] h-full rounded-r-lg '>Info about Women Outfits</p>
                </div>
              </div>
            )}
          <div className={ `flex justify-center items-center ${styles.box1} ${styles.chi}` }>Children</div>
          <div className={ `flex justify-center items-center ${styles.box1} ${styles.shi}` }>Shirts</div>
        </div>
    </div>
  )
}

export default Hero