import React from 'react'
import w2 from '../../../assets/images/w2.png'
import { Link } from 'react-router-dom';
import styles from "./LatestBlog.module.css"

const LatestBlog = () => {
  return (
    <div className='bg-white pt-[100px] pb-[100px] '>
        <div className='bg-[#FFC47D] p-[20px] text-black mb-[50px] '>
            <p className='text-[50px] '>LATEST FROM OUT BLOG</p>
        </div>
        <div className='pl-[20px] '>
            <p className='text-white text-[30px] '>READ UP ON OUR LATEST INFO</p>
        </div>
        <div className='flex justify-around items-center p-[20px] '>
            <div className='w-[450px] h-[550px] flex flex-col justify-start items-start bg-white shadow-lg/30 shadow-black '>
                <img className='w-[450px] h-[250px] bg-[#FFC47D] object-contain ' src={w2} alt=''/>
                <p className='text-[30px] p-[10px] '>BLOG TITLE</p>
                <p className={styles.txt}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <Link className='self-end'>
                    <p className='text-[24px] p-[10px] underline '>Read More</p>
                </Link>
            </div>
            <div className='w-[450px] h-[550px] flex flex-col justify-start items-start bg-white shadow-lg/30 shadow-black '>
                <img className='w-[450px] h-[250px] bg-[#FFC47D] object-contain ' src={w2} alt=''/>
                <p className='text-[30px] p-[10px] '>BLOG TITLE</p>
                <p className={styles.txt}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <Link className='self-end'>
                    <p className='text-[24px] p-[10px] underline '>Read More</p>
                </Link>
            </div>
            <div className='w-[450px] h-[550px] flex flex-col justify-start items-start bg-white shadow-lg/30 shadow-black '>
                <img className='w-[450px] h-[250px] bg-[#FFC47D] object-contain ' src={w2} alt=''/>
                <p className='text-[30px] p-[10px] '>BLOG TITLE</p>
                <p className={styles.txt}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <Link className='self-end'>
                    <p className='text-[24px] p-[10px] underline '>Read More</p>
                </Link>
            </div>
        </div>
        <Link>
            <p className='text-[24px] pl-[20px] underline '>Visit Our Blog</p>
        </Link>
            
    </div>
  )
}

export default LatestBlog