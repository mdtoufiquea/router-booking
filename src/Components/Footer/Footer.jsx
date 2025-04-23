import React from 'react';
import { NavLink } from 'react-router';
import { FcPlus } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";

const Footer = () => {
    return (
        <div className='bg-white py-16'>
            <div className='flex justify-center my-5 items-center'>
                <FcPlus size={30} />
                <h1 className='text-3xl'>DocTalk</h1>
            </div>
             <div className='flex gap-5 text-xl justify-center mb-5 pb-5 border-b-1 border-dashed border-gray-400 w-2/3 mx-auto'>
             <NavLink to='/'>Home</NavLink>
             <NavLink to='/booking'>My-Bookings</NavLink>
             <NavLink to='blog'>Blogs</NavLink>
             <NavLink to='contact'>Contact Us</NavLink>
             </div>
             <div className='flex gap-5 justify-center'>
                <a href="https://www.facebook.com/toufique.islam.525678"
                target="_blank"><FaFacebook size={25}/></a>
                <a href="https://x.com/Toufique684583"
                target="_blank"><BsTwitterX size={25}/></a>
                <a href="https://www.linkedin.com/" target="_blank"><FaLinkedin size={25}/></a>
                <a href="https://www.youtube.com/" target="_blank"><IoLogoYoutube size={25}/></a>
             </div>

        </div>
    );
};

export default Footer;