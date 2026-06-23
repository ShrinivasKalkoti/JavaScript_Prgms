console.log("1 Open BMS");
console.log("2 Select movie");
console.log("3 Select seats");
console.log("4 Make payment");
console.log("5 Ticket Booked");

//set timeout
setTimeout(() => {
    console.log("1. Open BookMyShow");
}, 8000);

setTimeout(() => {
    console.log("2. Search Movie");
}, 5000);

setTimeout(() => {
    console.log("3. Select seats");
}, 3000);

setTimeout(() => {
    console.log("4. Make payment");
}, 1000);

setTimeout(() => {
    console.log("5. Ticket Booked");
}, 2000);

//callbacks
setTimeout(() => {
    console.log("1. Open BookMyShow");
    setTimeout(() => {
        console.log("2. Search Movie");
        setTimeout(() => {
            console.log("3. Select Seats");
            setTimeout(() => {
                console.log("4. Make payment");
                setTimeout(() => {
                    console.log("5. Ticket Booked");
                }, 2000)
            }, 1000)
        }, 3000)
    }, 5000)
}, 8000)