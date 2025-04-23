import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getstore } from "../../Utility/Addto";
import BookList from "../BookList/BookList";

const Booking = () => {

    const [myBooking, setMyBooking] = useState([]);
    const data = useLoaderData();
    // console.log(data)
    useEffect(() =>{
        const storeData = getstore();
        const convertData = storeData.map(id => parseInt(id));
        const bookList = data.filter(doctor => convertData.includes(doctor.id));
        setMyBooking(bookList)
       
    }, [] )
    console.log(myBooking)
    return (
        <div>
            <div>
                <h1 className="text-2xl font-bold text-center">My Today Appointment</h1>
                <p className="text-gray-500 text-center my-3">Our platform connects you with verified experience doctors across various specialties</p>
            {
                myBooking.map(number => <BookList number={number}></BookList>)
            }
            </div>
        </div>
    );
};

export default Booking;