import React from 'react';
import Banner from '../Banner/Banner';
import Doctors from '../Doctors/Doctors';
import { useLoaderData } from 'react-router';
import TotalDoctors from '../TotalDoctors/TotalDoctors';

const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <Doctors data={data}></Doctors>
            <TotalDoctors></TotalDoctors>
        </div>
    );
};

export default Home;