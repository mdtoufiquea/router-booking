import React from 'react';
import { Link } from 'react-router';

const Doctor = ({doctor}) => {
    console.log(doctor)
    return (
        <div>
            <div className='bg-white p-5 rounded-lg'>
            <div>
                <img  className='w-[470px] lg:h-[310px] rounded-lg' src={doctor.image} alt="" />
            </div>
            <div>
                <button className='px-2 py-1 rounded-3xl text-green-500 bg-green-50 border-green-100 border my-2 mr-2'>Available</button>
                <button className='text-blue-500 px-3 py-1 bg-blue-50 border-blue-100 border rounded-3xl'>{doctor.experience} Experience</button>
            </div>
            <div>
                <h1 className='text-xl font-bold'>{doctor.name}</h1>
                <p className='text-gray-500'>{doctor.education}</p>
                <div className='flex gap-1 border-b border-dashed border-gray-400 pb-3 mb-3'>
                    <p className='border rounded-full w-6 text-center text-gray-500'>R</p>
                    <p className='text-gray-500'>Reg No:{doctor.registrationNumber}</p>
                </div>
                <Link to={`/details/${doctor.id}`}>
                <button className='w-full border rounded-2xl text-blue-600 hover:bg-blue-500 hover:text-white'>View Details</button>
                </Link>
            </div>
        </div>
        </div>
    );
};

export default Doctor;