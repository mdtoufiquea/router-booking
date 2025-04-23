import React from 'react';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='pt-40 pb-[580px]'>
            <div className='max-w-10/12 mx-auto bg-white rounded-2xl'>
            <h1 className='text-3xl font-bold text-center py-5'>No doctor Found!!</h1>
            <p className='text-center text-gray-500'>No Doctor Found With This Id No-</p>
            <p className='text-gray-500 text-center py-2'>Error Error Error</p>
            <Link to='/'>
           <div className='flex justify-center pb-5 pt-2'>
           <button className='bg-blue-500 px-3 py-1 rounded-2xl font-bold text-white'>View All Doctor</button>
           </div>
            </Link>
        </div>
        </div>
    );
};

export default Error;