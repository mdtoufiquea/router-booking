import React from 'react';
import { Link } from 'react-router';

const Contact = () => {
    return (
        <div>
            <img className='w-[400px] mx-auto mt-48 mb-28 rounded-2xl' src="https://img.freepik.com/free-vector/oops-404-error-with-broken-robot-concept-illustration_114360-5529.jpg?t=st=1745389734~exp=1745393334~hmac=ecd9bd04665aabaed035a704cd9fb1067d847f25e73e5836414b8f97f922851d&w=740" alt="" />
            <h1 className='text-3xl font-bold text-red-500 text-center my-2'>404 - Page Not Found</h1>
            <p className='text-gray-500 font-bold text-center'>Oops! The Page Looking For Dosen't Exit</p>
            <Link to='/'>
            <div className='flex justify-center mt-5 mb-12'>
            <button className='bg-blue-600 px-3 py-1 rounded-2xl text-white '>Back To Home</button>
            </div>
            </Link>
           
        </div>
    );
};

export default Contact;