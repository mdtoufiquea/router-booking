import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router-dom';
import { addStore, getstore } from '../../Utility/Addto';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DoctorDetails = () => {
    const { id } = useParams();
    const newId = parseInt(id)
    const data = useLoaderData();
    const newData = data.find(doctor => doctor.id === newId);

    console.log(id)



    const handleBooking = (id) => {

        const stored = getstore();
        if (stored.includes(id)) {
            toast.warning("You have already booked this appointment.");
        } else {
            addStore(id);
            toast.success("Appointment Booked Successfully!");
        }

    addStore(id)


    }
   
    return (
        <div>
            <div className='bg-white max-w-10/12 mx-auto rounded-lg p-6 mt-3'>
                <h1 className='text-3xl font-bold text-center'>Doctor’s Profile Details</h1>
                <p className='text-gray-500 text-center'>A doctor, also known as a physician, is a licensed healthcare professional who practices medicine to maintain and restore human health. They diagnose, treat, and prevent <br /> illnesses and injuries, often specializing in specific areas of medicine.</p>
               
            </div>
            <div className='flex gap-10 py-5 bg-white max-w-10/12 mx-auto rounded-lg p-3 my-10'>
            <div>
            <img className='w-[470px] rounded-xl' src={newData.image} alt="" />
            </div>
            <div className='my-auto'>
                <h1 className='text-2xl font-bold'>{newData.name}</h1>
                <p className='text-gray-500 py-1'>{newData.education}</p>
                <p className='text-gray-500'>Working At</p>
                <h1 className='text-lg font-bold'>{newData.workAt}</h1>
                <h1 className='text-gray-500 border-b border-t border-dashed border-gray-400 py-2 my-3'>Reg No:  {newData.registrationNumber}</h1>
                <div className='flex gap-7 py-2'>
                    <h1 className='font-bold'>Available:</h1>
                    <div>
                    <button className='mr-3 text-amber-500 bg-amber-100 px-2 border py-1 rounded-2xl'>Sunday</button>
                    <button className='mr-3 text-amber-500 bg-amber-100 px-2 border py-1 rounded-2xl'>Monday</button>
                    <button className='mr-3 text-amber-500 bg-amber-100 px-2 border py-1 rounded-2xl'>Wednesday</button>
                    </div>
                </div>
                <h1 className='font-bold'>Consultation Free: <span className='text-blue-500'>Taka: 300</span> <span className='text-gray-500'>(incl vat)</span> <span className='text-blue-500'>Per consultation</span></h1>
            </div>
            
            </div>
            <div className='max-w-10/12 mx-auto bg-white p-5 rounded-lg mb-10'>
                <h1 className='text-xl font-bold text-center'>Book an Appointment</h1>
                <div className='flex justify-between py-2'>
                    <h1 className='font-bold'>Availability</h1>
                    <button className='bg-green-100 text-green-500 px-2 rounded-xl border'>Doctor Available Today</button>
                </div>
              <button className='text-amber-600 bg-amber-100 px-2 rounded-2xl w-full my-3 '> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</button>
               <br />
                <Link to='/booking'>
                <button onClick={() => handleBooking(id)} className='bg-blue-500 px-2 py-1 w-full text-lg text-white rounded-2xl my-5'> Book Appointment Now</button>
               
                </Link>
                <ToastContainer /> 

            </div>
           
        </div>
    );
};

export default DoctorDetails;