import React from 'react'
import w1 from '../../assets/images/w1.png'
import logo from '../../assets/Adarlogo.png'
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="relative w-[200px] h-[100dvh] bg-[#FF5A62] bg-[url('/src/assets/images/leavess.png')] bg-no-repeat bg-center bg-cover overflow-hidden">
        <Link className="logo" href="#">
            <img src={logo} alt='logo' className='w-[150px] h-auto absolute top-[5px] left-1/2 -translate-x-1/2 '/>
        </Link>
        <img
            src={w1}
            alt="pic"
            className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] opacity-90"
        />
    </div>
  )
}

export default Sidebar