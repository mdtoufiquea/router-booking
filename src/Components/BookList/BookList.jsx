import React from 'react';
import { ToastContainer, toast } from 'react-toastify';

const BookList = ({number}) => {
    const notify = () => toast.warning("Cancel Appointment");

    return (
        <div className='bg-white rounded-xl my-7 p-3 max-w-10/12 mx-auto'>
           <h1 className='text-xl font-bold'>{number.name}</h1>
           <div className='flex justify-between text-gray-500 pb-3 border-b border-dashed border-gray-400 mb-5'>
            <p>{number.education}</p>
            <p>Appointment Fee : Taka: 300 +vat </p>
           
           </div>
           <button onClick={notify} className='w-full text-amber-600 border rounded-2xl text-xl font-bold py-0.5 hover:bg-amber-500 hover:text-white'>Cancel Appointment</button>
           
           <ToastContainer />
        </div>
    );
};

export default BookList;