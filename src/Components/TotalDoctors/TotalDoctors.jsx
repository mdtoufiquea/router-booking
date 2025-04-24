import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const CounterItem = ({ end, suffix, label, image }) => {
    const [ref, inView] = useInView({
      triggerOnce: true, 
      threshold: 0.5, 
    });
  
    return (
      <div ref={ref} className='bg-white p-5 rounded-lg w-full'>
        <img src={image} alt="" />
        <h1 className='text-4xl font-bold my-2'>
          {inView ? <CountUp end={end} duration={3} suffix={suffix} /> : '0'}
        </h1>
        <p className='text-gray-500'>{label}</p>
      </div>
    );
  };

const TotalDoctors = () => {

    return (
        <div className='max-w-10/12 mx-auto'>
            <div>
                <h1 className='text-3xl font-bold text-center'>We Provide Best Medical Services</h1>
                <p className='text-gray-500 text-center my-2'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            </div>
            <div className='flex gap-20 my-10'>
        <CounterItem 
          end={199} 
          suffix="+" 
          label="Total Doctors" 
          image="https://i.ibb.co.com/RTS4WmQc/success-doctor.png" 
        />
        <CounterItem 
          end={467} 
          suffix="+" 
          label="Total Reviews" 
          image="https://i.ibb.co.com/wr26DTJq/success-review.png" 
        />
        <CounterItem 
          end={1900} 
          suffix="+" 
          label="Patients" 
          image="https://i.ibb.co.com/mr5mYY88/success-patients.png" 
        />
        <CounterItem 
          end={300} 
          suffix="+" 
          label="Total Staffs" 
          image="https://i.ibb.co.com/v6V1qwVm/success-staffs.png" 
        />
      </div>
        </div>
    );
};

export default TotalDoctors;