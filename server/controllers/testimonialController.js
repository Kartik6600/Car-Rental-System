// controllers/reviewController.js
import Testimonial from '../models/Testimonial.js'
import Booking from '../models/Booking.js'

// Submit a review
export const submitReview = async (req, res) => {
  try {
    const { bookingId, rating, review } = req.body;
    const userId = req.user._id;

    // Verify the booking exists and belongs to the user
    const booking = await Booking.findOne({
      _id: bookingId,
      user: userId,
      status: 'confirmed'
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found or not eligible for review'
      });
    }

    // Check if review already exists for this booking
    const existingReview = await Testimonial.findOne({ booking: bookingId });
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'Review already submitted for this booking'
      });
    }

    // Create new testimonial
    const newTestimonial = new Testimonial({
      user: userId,
      booking: bookingId,
      car: booking.car,
      rating,
      review,
      name: req.user.name,
      status: 'confirmed' // Admin can approve later
    });

    await newTestimonial.save();

    // Update booking to mark it as reviewed
    booking.hasReview = true;
    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully! It will be visible after approval.',
      testimonial: newTestimonial
    });

  } catch (error) {
    console.error('Error submitting testimonial:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all approved reviews
export const getApprovedTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'confirmed' })
      .populate('car', 'brand model') // Populate car details if needed
      .sort({ createdAt: -1 })
      .lean(); // Convert to plain JavaScript objects

    res.status(200).json({
      success: true,
      count: testimonials.length,
      reviews: testimonials // This is what your frontend expects
    });
    res.json({ message: "Testimonials working" });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching testimonials'
    });
  }
};