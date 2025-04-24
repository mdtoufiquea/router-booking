import React, { Suspense } from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';


const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
           <Suspense fallback={<span>Loading...</span>}>
           <Outlet></Outlet>
           </Suspense>
            <Footer></Footer>
        </div>
    );
};

export default Root;