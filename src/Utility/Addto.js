const getstore = () => {
    const storeBooking = localStorage.getItem("bookNow");
    if(storeBooking){
        const storeBookingData = JSON.parse(storeBooking);
        return storeBookingData;

    }
    else{
        return [];
    }
}

const addStore = (id) => {
    const storeBookingData = getstore();
    if(storeBookingData.includes(id)){
        // alert('Already You added')
    }
    else{
        storeBookingData.push(id);
        const data = JSON.stringify(storeBookingData);
        localStorage.setItem("bookNow", data)
    }
}

export {addStore, getstore};