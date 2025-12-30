import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='h-[300px] p-[20px] flex justify-evenly bg-black '>
        <div className='text-[#FF5A62]'>
            <h2 className='text-[40px] '>You won't want to miss this</h2>
            <p className='FootP'>Sign up to receive updates on our products</p>
            <form className='flex flex-col justify-around gap-[10px] '>
                <label for="email" >Email Address</label>
                <input className='border-b-[1px] border-[#FF5A62] ' type="email" id="email" name="email"/>

                <input type="submit" value="SUBMIT"/>
            </form>
        </div>
        <div className="w-[2px] h-full bg-[#FF5A62]"></div>
        <div className='text-[#FF5A62] '>
            <h2 className='text-center text-[40px] '>AdarGlamor</h2>
            <p className='w-[300px] text-center '>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
    </div>
  )
}

export default Footer