import Booking from "../models/Booking.js"
import Car from "../models/Car.js";


// Availability check
const checkAvailability = async (car, pickupDate, returnDate) =>{
    const bookings = await Booking.find({
        car,
        pickupDate: {$lte: returnDate},
        returnDate: {$gte: pickupDate},
    })
    return bookings.length === 0;
}

// API to check date & location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const {location, pickupDate, returnDate} = req.body;
        // check car available for given location
        const cars = await Car.find({location, isAvailable: true})
        // chack car available for given date
        const availableCarsPromises = cars.map(async (car)=>{
            const isAvailable = await checkAvailability(car._id, pickupDate, returnDate)
            return {...car._doc, isAvailable: isAvailable};
        })
        let availableCars = await Promise.all(availableCarsPromises);
        availableCars = availableCars.filter(car => car.isAvailable === true)
        res.json({success:true, availableCars})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}

//API to create booking
export const createBooking = async (req, res) => {
    try {
        const {_id} = req.user;
        const {car, pickupDate, returnDate} = req.body;
        const isAvailable = await checkAvailability(car, pickupDate, returnDate)
        if(!isAvailable){
            return res.json({success:false, message: "Car is not available for given date."})
        } 
        const carData = await Car.findById(car);
        // calculate price based on pickup and return
        const picked = new Date(pickupDate);
        const returned = new Date(returnDate);
        const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24))
        const price = carData.pricePerDay * noOfDays;
        await Booking.create({car, owner: carData.owner, user:_id, pickupDate, returnDate, price})
        res.json({success:true, message: "Booking created successfully."})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message}) 
    }
}

// API to list user bookings
export const getUserBookings = async (req, res) => {
    try {
        const {_id} = req.user;
        const bookings = await Booking.find({user:_id}).populate("car").sort({createdAt: -1})
        res.json({success:true, bookings})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message}) 
    }
}

// API get owner booking
export const getOwnerBookings = async (req, res) => {
    try {
        if(req.user.role !== 'owner'){
            return res.json({success:false, message: "You are not an owner."})
        }
        const bookings = await Booking.find({user: req.user._id}).populate('car user').select("-user.password").sort({createdAt: -1})
        res.json({success:true, bookings})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message}) 
    }
}

// APT owner update bookings
export const changeBookingStatus = async (req, res) => {
  try {
    const { _id } = req.user;
    const { bookingId, status } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.json({ success: false, message: "Booking not found" });
    }
    if (!booking.user.equals(_id)) {
        return res.json({ success: false, message: "You are not the owner." });
    }
    booking.status = status;
    await booking.save();
    res.json({ success: true, message: "Booking updated successfully." });
  } catch (error) {
    console.log("Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addReviewToBooking = async (req, res) => {
  try {
    const { rating, review } = req.body
    const booking = await Booking.findById(req.params.id)

    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" })
    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "Unauthorized" })

    booking.rating = rating
    booking.review = review
    await booking.save()

    res.json({ success: true, message: "Review added" })
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" })
  }
}
