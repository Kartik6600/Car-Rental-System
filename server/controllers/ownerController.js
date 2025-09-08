import User from "../models/User.js";
import fs from 'fs';
import imagekit from "../configs/imageKit.js"
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

// API to change role
export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user;
    // Validate user ID
    if (!_id) {
      return res.status(400).json({ 
        success: false, 
        message: "User ID is required" 
      });
    }
    // Check if user already has owner role
    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }
    if (user.role === 'owner') {
      return res.status(200).json({ 
        success: true, 
        message: "User is already an owner" 
      });
    }
    // Update role and return user data (excluding sensitive info)
    const updatedUser = await User.findByIdAndUpdate(
      _id,
      { role: "owner" },
      { new: true, select: '-password -refreshToken' }
    );
    // Log the role change
    console.log(`User ${_id} changed role to owner`);
    res.status(200).json({
      success: true,
      message: "Now you can list cars",
      user: updatedUser
    });
  } catch (error) {
    console.error("Role change error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error"
    });
  }
};


// API to List Car
export const addCar = async (req,res)=>{
    try {
        const {_id} = req.owner;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;

        //upload image to imagekit
        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/cars'
        })
        // optimization through imagekit URL
        var optimizedImageUrl = imagekit.url({
            path : response.filePath,
            transformation : [
                {width:'1280'}, // width resize
                {quality: 'auto'}, // auto compression
                {format: 'webp'} // convert to modern formate
            ]
        });
        const image = optimizedImageUrl
        await Car.create({...car, user:_id, image})
        res.json({success:true, message:"Car Added"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}

// API to List Owner Car
export const getOwnerCar = async (req, res) => {
    try {
        const {_id} = req.user;
        const cars = await Car.find({owner:_id})
        res.json({success:true, cars})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}

// API to toggle car availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const {_id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId)
        if(car.owner.toString() !== _id.toString()){
            return res.json({success:false, message: "Unauthorized"})
        }
        car.isAvailable = !car.isAvailable;
        await car.save()
        res.json({success:true, message:"Availability Toggled"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}

// API to Update Car
export const updateCar = async (req, res) => {
    try {
        const { _id } = req.user; // Current logged-in user
        const { carId, ...updateData } = req.body; // Destructure carId and other fields
        // Find the car
        const car = await Car.findById(carId);
        if (!car) {
            return res.json({ success: false, message: "Car not found" });
        }
        // Verify ownership (same as deleteCar)
        if (car.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }
        // List of updatable fields (excluding protected fields)
        const allowedUpdates = [
            'brand',
            'model',
            'image',
            'year',
            'category',
            'seating_capacity',
            'fuel_type',
            'transmission',
            'pricePerDay',
            'location',
            'description',
        ];
        // Check for invalid update fields
        const updates = Object.keys(updateData);
        const isValidOperation = updates.every(update => 
            allowedUpdates.includes(update)
        );
        if (!isValidOperation) {
            return res.json({ 
                success: false, 
                message: "Invalid update fields attempted" 
            });
        }
        // Apply updates
        updates.forEach(update => {
            car[update] = updateData[update];
        });
        await car.save();
        res.json({ 
            success: true, 
            message: "Car updated successfully",
            car 
        });
    } catch (error) {
        console.log(error.message);
        res.json({ 
            success: false, 
            message: error.message 
        });
    }
}

// API to Delete Car
export const deleteCar = async (req, res) => {
    try {
        const {_id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId)
        if(car.owner.toString() !== _id.toString()){
            return res.json({success:false, message: "Unauthorized"})
        }
        car.owner = null;
        car.isAvailable = false;
        await car.save()
        res.json({success:true, message:"Car Removed"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}

//API to get Dashboard data
export const getDashboardData = async (req, res) => {
  try {
    const ownerId = req.user.id;
    console.log('Owner ID:', ownerId); // Debugging
    // 68886ba5f327b7fe198970d2
    const totalCars = await Car.countDocuments({ owner: ownerId });
    const bookings = await Booking.find({ user: ownerId }).lean();

    // Default values when no data exists
    const dashboardData = {
      totalCars: totalCars || 0,
      totalBookings: bookings.length || 0,
      pendingBookings: bookings.filter(b => b.status === 'pending').length || 0,
      completedBookings: bookings.filter(b => b.status === 'confirmed').length || 0,
      recentBookings: bookings
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5) || [],
      monthlyRevenue: bookings
        .filter(b => new Date(b.createdAt).getMonth() === new Date().getMonth() && b.status === 'confirmed')
        .reduce((sum, b) => sum + b.price, 0) || 0,
      yearlyRevenue: bookings
        .filter(b => new Date(b.createdAt).getFullYear() === new Date().getFullYear() && b.status === 'confirmed')
        .reduce((sum, b) => sum + b.price, 0) || 0
    };

    res.status(200).json({
      success: true,
      dashboardData
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const updateUserImage = async (req, res) => {
    try {
        const {_id, role} = req.user;
        const imageFile = req.file;

        //upload image to imagekit
        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/users'
        })
        // optimization through imagekit URL
        var optimizedImageUrl = imagekit.url({
            path : response.filePath,
            transformation : [
                {width:'400'}, // width resize
                {quality: 'auto'}, // auto compression
                {format: 'webp'} // convert to modern formate
            ]
        });
        const image = optimizedImageUrl
        await User.findByIdAndUpdate(_id, {image});
        res.json({success:true, message:"Image Updated"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message: error.message})
    }
}