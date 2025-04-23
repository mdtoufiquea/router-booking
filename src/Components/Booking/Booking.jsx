import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getstore } from "../../Utility/Addto";
import BookList from "../BookList/BookList";
import { Link } from "react-router";

const Booking = () => {

    const [myBooking, setMyBooking] = useState([]);
    const data = useLoaderData();

    useEffect(() => {
        const storeData = getstore();
        const convertData = storeData.map(id => parseInt(id));
        const bookList = data.filter(doctor => convertData.includes(doctor.id));
        setMyBooking(bookList);
    }, []);

    return (
        <div>
            {
                myBooking.length === 0 ? (
                    <>
                        <h1 className="text-3xl font-bold text-center pt-20">You Have not Booked any appointment yet</h1> 
                        <p className="text-center text-gray-500 my-10">
                            Our platform connects you with verified experience doctors across various specialties
                        </p>
                        <Link to='/'>
                            <div className="flex justify-center pb-40">
                                <button className="bg-blue-500 px-2 py-1 text-white font-bold rounded-md">
                                    Book an Appointment
                                </button>
                            </div>
                        </Link>
                    </>
                ) : ( 
                    <div>
                        <h1 className="text-2xl font-bold text-center">My Today Appointment</h1> 
                        <p className="text-gray-500 text-center my-3">
                            Our platform connects you with verified experience doctors across various specialties
                        </p>
                        {
                            myBooking.map(number => (
                                <BookList key={number.id} number={number} /> 
                            ))
                        }
                    </div>
                )
            }
        </div>
    );
};

export default Booking;
