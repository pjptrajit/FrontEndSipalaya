
import { NavLink } from 'react-router-dom'
import esewa from '../assets/esewa.png'
import connectips from '../assets/connectips.png'
import { IoLogoInstagram } from "react-icons/io";
import { CiFacebook } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { PiCopyrightLight } from "react-icons/pi";



function Footer() {
    return (
        <div >
            <div className=' bg-gray-100 space-y-10 md:flex md:pt-10 md:px-20 '>
                <div className=' md:w-1/4 space-y-4 p-5 '>
                    <h1 className='text-xl font-bold'>Logo</h1>
                    <h1> At <span className='font-bold'>Sipalaya</span>, We're here to help you thrive. Lern in demand skills, get hired, and
                        advance your career with us. Join today and unlock your potential!
                    </h1>
                    <div>
                        <h1><span className='font-bold'>WhatsApp / Phone: </span> 9800000000</h1>
                        <h1><span className='font-bold'>Gmail: </span> abcdef@gmail.com</h1>
                    </div>

                </div>
                <div className=' md:w-1/4 space-y-4 p-5 '>
                    <h1 className='text-xl font-bold'>QUICK LINKS</h1>
                    <div className='flex flex-col gap-3'>
                        <NavLink to="/dashboard">Dashboard</NavLink>
                        <NavLink to="/courses">Courses</NavLink>
                        <NavLink to="/">Certificate Verification</NavLink>
                        <NavLink to="/contact">Contact Us</NavLink>
                        <NavLink to="/">Refund and Cancellation Policy</NavLink>
                    </div>
                </div>
                <div className=' md:w-1/4 space-y-4 p-5  '>
                    <h1 className='text-xl font-bold'>
                        EXPLORE OUR COURSES</h1>
                    <div className='flex flex-col gap-3'>
                        <NavLink to="/">Python With Data Science | (3-6) Months</NavLink>
                        <NavLink to="/">MERN STACK | 3 Months</NavLink>
                        <NavLink to="/">Full Stack Web Development in Python With Django | 3 Months</NavLink>
                    </div>
                </div>
                <div className=' md:w-1/4 space-y-4 p-5 '>
                    <h1 className='text-xl font-bold '>PAYMENT POWERED BY</h1>
                    <div className='flex items-center gap-10  '>
                        <div><img src={esewa} alt="Esewa" width={100} /></div>
                        <div><img src={connectips} alt="Connect IPS" width={100} /></div>
                    </div>
                </div>

            </div>
            <div className='bg-white w-full  px-5 py-2.5 md:px-20 '>
                <div className='flex flex-col md:flex-row md:justify-between   justify-center items-center gap-5 py-5 '>
                    <div className='flex gap-1.5 '>
                        <IoLogoInstagram size={25}/>
                        <CiFacebook  size={25}/>
                        <CiLinkedin size={25}/>
                    </div>
                    <div className='flex flex-col items-center'>
                        <NavLink to="/blogs">Blogs</NavLink>
                        <NavLink to="/">Refund & Cancellation</NavLink>
                    </div>
                </div>
                <hr />
                <div className='flex justify-center items-center gap-2  py-5'>
                    <PiCopyrightLight /> <h1>All rights reserved.</h1>
                </div>

            </div>
        </div>
    )
}

export default Footer