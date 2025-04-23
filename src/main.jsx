import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import DoctorDetails from './Components/DoctorDetails/DoctorDetails.jsx';
import Blogs from './Components/Blogs/Blogs.jsx';
import Contact from './Components/Contact/Contact.jsx';
import Booking from './Components/Booking/Booking.jsx';
import Error from './Components/Error/Error.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
   
    children: [
      {
        index:true,
        path: '/',
        loader: () => fetch('/Doctors.json').then(res => res.json()),
        Component: Home
        
      },
      {
        path: '/details/:id',
        loader: () => fetch('/Doctors.json').then(res => res.json()),
        Component: DoctorDetails
      },
      {
        path: '/blog',
        loader: () => fetch('Blogs.json'),
        Component: Blogs,
      },
      {
        path: '/contact',
        Component: Contact
      },
      {
        path: '/booking',
        loader: () => fetch('/Doctors.json').then(res => res.json()),
        Component: Booking
      }
      
    ]
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
