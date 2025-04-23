import React from 'react';

const TotalDoctors = () => {
    return (
        <div className='max-w-10/12 mx-auto'>
            <div>
                <h1 className='text-3xl font-bold text-center'>We Provide Best Medical Services</h1>
                <p className='text-gray-500 text-center my-2'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            </div>
            <div className='flex gap-20 my-10'>
                <div className='bg-white p-5 rounded-lg w-full'>
                    <img src="https://i.ibb.co.com/RTS4WmQc/success-doctor.png" alt="" />
                    <h1 className='text-4xl font-bold my-2'>199+</h1>
                    <p className='text-gray-500'>Total Doctors</p>
                </div>
                <div className='bg-white p-5 rounded-lg w-full'>
                    <img src="https://i.ibb.co.com/wr26DTJq/success-review.png" alt="" />
                    <h1 className='text-4xl font-bold my-2'>467+</h1>
                    <p className='text-gray-500'>Total Reviews</p>
                </div>
                <div className='bg-white p-5 rounded-lg w-full'>
                    <img src="https://i.ibb.co.com/mr5mYY88/success-patients.png" alt="" />
                    <h1 className='text-4xl font-bold my-2'>1900+</h1>
                    <p className='text-gray-500'>Patients</p>
                </div>
                <div className='bg-white p-5 rounded-lg w-full'>
                    <img src="https://i.ibb.co.com/v6V1qwVm/success-staffs.png" alt="" />
                    <h1 className='text-4xl font-bold my-2'>300+</h1>
                    <p className='text-gray-500'>Total Stuffs</p>
                </div>
                
            </div>
        </div>
    );
};

export default TotalDoctors;