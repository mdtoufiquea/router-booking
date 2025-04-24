import React from 'react';
import { NavLink } from 'react-router';
import { FcPlus } from "react-icons/fc";
import './Nav.css'


const Navbar = () => {

    const links = <>
    <NavLink to='/' className="mx-5 my-2">Home</NavLink>
    <NavLink to='/booking' className="mx-5 my-2">My-Bookings</NavLink>
    <NavLink to='/blog' className="mx-5 my-2">Blogs</NavLink>
    <NavLink to='/contact' className="mx-5 my-2">Contact Us</NavLink>

    </>

    return (
        <div>
            <div className="navbar">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-emerald-950 text-white ">
        {
            links
        }
      </ul>
    </div>
    <FcPlus size={30} />
    <a className="btn btn-ghost text-2xl">DocTalk</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 text-xl">
      {
        links
      }
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-green-500 rounded-3xl">Emergency</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;