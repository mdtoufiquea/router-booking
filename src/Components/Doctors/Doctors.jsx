import React, { useState } from 'react';
import Doctor from '../Doctor/Doctor';


const Doctors = ({data}) => {
    console.log(data)

   const [showAll, setShowAll] = useState(false)

    const visibleDoctors = showAll ? data : data.slice(0, 6);
    return (
        <div>
            <div className='max-w-10/12 mx-auto'>
           <h1 className='text-3xl font-bold text-center mt-16'>Our Best Doctors</h1>
           <p className='text-gray-500 text-center mt-3 mb-10'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {
                visibleDoctors.map(doctor => <Doctor key={doctor.id} doctor={doctor}></Doctor>)
            }
           </div>
           
        </div>
        <div className='flex justify-center'>
        <button onClick={() => setShowAll(true)} className='bg-blue-500 px-5 py-2 rounded-3xl text-white my-8 '>View All Doctors</button>
        </div>
        </div>
    );
};

export default Doctors;