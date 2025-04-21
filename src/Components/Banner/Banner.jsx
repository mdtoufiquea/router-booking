import React from 'react';

const Banner = () => {
    return (
        <div className='max-w-11/12  bg-linear-to-b from-[] to-[#FFFFFF] p-2 mx-auto rounded-lg border-3 border-white'>
            <div>
                <h1 className='text-4xl font-bold text-center pt-10 pb-5'>Dependable Care, Backed by Trusted <br /> Professionals.</h1>
                <p className='text-gray-500 text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                <div className='flex justify-center gap-5 pb-10'>
                    <input className='border border-gray-300 rounded-2xl p-1 shadow-2xl' placeholder='Search any doctor...' type="text" />
                    <button className='bg-green-500 rounded-2xl px-3 py-1'>Search Now</button>
                </div>
            </div>
            <div className='flex justify-center gap-10'>
                <img src="https://i.ibb.co.com/JW2WJPrB/banner-img-1.png" alt="" />
                <img src="https://i.ibb.co.com/JW2WJPrB/banner-img-1.png" alt="" />
            </div>
        </div>
    );
};

export default Banner;