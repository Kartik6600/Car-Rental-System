// import React from 'react'
// import {assets} from '../assets/assets'
// import { useEffect } from 'react'
// import Title from '../components/Title'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const MyBookings = () => {
//   const {axios, currency, user} = useAppContext();
//   const [bookings , setBookings] = React.useState([])
//   const fetchMyBookings = async () => {
//     try {
//       const {data} = await axios.get('/api/bookings/user')
//       if(data.success){
//         setBookings(data.bookings)
//       } else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(() => {
//     user && fetchMyBookings()
//   }, [user])

//   return (
//       <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}}
//       className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl'>
//         <Title title='My Bookings' subTitle='View and manage your all car bookings' align="left" />
//           <div>
//             {bookings.map((booking, index) => (
//               booking.car ? (
//                 <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6, delay:index*0.1}}
//                 key={booking._id} className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lf mt-5 first:mt-12'>
//                   {/* Car image & info */}
//                   <div className='md:col-span-1'>
//                     <div className='rounded-md overflow-hidden mb-3'>
//                       <img
//                         src={booking.car.image || assets.car_placeholder}
//                         alt={`${booking.car.brand} ${booking.car.model}`}
//                         className='w-full h-auto aspect-video object-cover'
//                       />
//                     </div>
//                     <p className='text-lg font-medium mt-2'>
//                       {booking.car.brand} {booking.car.model}
//                     </p>
//                     <p className='text-gray-500'>
//                       {booking.car.year} • {booking.car.category} • {booking.car.location}
//                     </p>
//                   </div>

//                   {/* booking Info */}
//                   <div className='md:col-span-2'>
//                     <div className='flex item-center gap-2'>
//                       <p className='px-3 py-1.5 bg-light rounded'>Booking #{index + 1}</p>
//                       <p className={`px-3 py-1 text-sm rounded-full ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>
//                         {booking.status}
//                       </p>
//                     </div>
//                     <div className='flex items-start gap-2 mt-3'>
//                       <img src={assets.calendar_icon_colored} alt="" className='w-4 h-4 mt-2' />
//                       <div>
//                         <p className='text-gray-500'>Rental Period</p>
//                         <p>{booking.pickupDate?.split('T')[0]} To {booking.returnDate?.split('T')[0]}</p>
//                       </div>
//                     </div>
//                     <div className='flex items-start gap-2 mt-3'>
//                       <img src={assets.location_icon_colored} alt="" className='w-4 h-4 mt-2' />
//                       <div>
//                         <p className='text-gray-500'>Pick-up Location</p>
//                         <p>{booking.car.location}</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* price */}
//                   <div className='md:col-span-1 flex flex-col justify-between gap-6'>
//                     <div className='text-sm text-gray-500 text-right'>
//                       <p>Total price</p>
//                       <h1 className='text-2xl font-semibold text-primary'>{currency} {booking.price}</h1>
//                       <p>Booked on {booking.createdAt?.split('T')[0]}</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               ) : null
//             ))}
//           </div>
//       </motion.div>
//     )
// }

// export default MyBookings




// import React, { useEffect, useState } from 'react'
// import { assets } from '../assets/assets'
// import Title from '../components/Title'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import { motion } from 'framer-motion'

// const MyBookings = () => {
//   const { axios, currency, user } = useAppContext()
//   const [bookings, setBookings] = useState([])
//   const [showReviewModal, setShowReviewModal] = useState(false)
//   const [selectedBooking, setSelectedBooking] = useState(null)
//   const [ratings, setRatings] = useState({})
//   const [reviews, setReviews] = useState({})

//   const fetchMyBookings = async () => {
//     try {
//       const { data } = await axios.get('/api/bookings/user')
//       if (data.success) {
//         setBookings(data.bookings)
//       } else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const handleReviewSubmit = async () => {
//     if (!selectedBooking) return
    
//     const missingRatings = selectedBooking.car && !ratings[selectedBooking.car._id]
//     if (missingRatings) {
//       toast.error("Please provide a rating before submitting.")
//       return
//     }

//     try {
//       const reviewData = {
//         productId: selectedBooking.car._id,
//         rating: ratings[selectedBooking.car._id],
//         review: reviews[selectedBooking.car._id] || '',
//       }

//       const { data } = await axios.post(
//         `/api/bookings/${selectedBooking._id}/review`,
//         reviewData
//       )

//       if (data.success) {
//         toast.success("Review submitted successfully!")
//         setShowReviewModal(false)
//         fetchMyBookings() // Refresh bookings to show the new review
//       } else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error("Failed to submit review")
//     }
//   }

//   useEffect(() => {
//     user && fetchMyBookings()
//   }, [user])

//   return (
//     <motion.div
//       initial={{ y: 30, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.6 }}
//       className="bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] py-20 px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48"
//     >
//       <div className="max-w-7xl mx-auto">
//         <Title title="My Bookings" subTitle="View and manage your all car bookings" align="center" />
//         <div className="mt-12 space-y-8">
//           {bookings.map((booking, index) => (
//             booking.car && (
//               <motion.div
//                 key={booking._id}
//                 initial={{ y: 20, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 className="bg-white shadow-sm rounded-lg p-6 md:p-8 border border-borderColor grid grid-cols-1 md:grid-cols-4 gap-6 drop-shadow-xl/50"
//               >
//                 {/* Car image & info */}
//                 <div className="md:col-span-1">
//                   <div className="rounded-lg overflow-hidden mb-3">
//                     <img
//                       src={booking.car.image || assets.car_placeholder}
//                       alt={`${booking.car.brand} ${booking.car.model}`}
//                       className="w-full aspect-video object-cover"
//                     />
//                   </div>
//                   <h2 className="text-lg font-medium">
//                     {booking.car.brand} {booking.car.model}
//                   </h2>
//                   <p className="text-gray-500 text-sm">
//                     {booking.car.year} • {booking.car.category} • {booking.car.location}
//                   </p>
//                 </div>

//                 {/* Booking Info */}
//                 <div className="md:col-span-2 space-y-4">
//                   <div className="flex items-center gap-3 flex-wrap">
//                     <span className="px-3 py-1.5 bg-light text-sm rounded">Booking #{index + 1}</span>
//                     <span className={`px-3 py-1.5 text-sm rounded-full ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>
//                       {booking.status}
//                     </span>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <img src={assets.calendar_icon_colored} alt="" className="w-4 h-4 mt-1" />
//                     <div>
//                       <p className="text-gray-500 text-sm">Rental Period</p>
//                       <p>{booking.pickupDate?.split('T')[0]} to {booking.returnDate?.split('T')[0]}</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <img src={assets.location_icon_colored} alt="" className="w-4 h-4 mt-1" />
//                     <div>
//                       <p className="text-gray-500 text-sm">Pick-up Location</p>
//                       <p>{booking.car.location}</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Price Info */}
//                 <div className="md:col-span-1 flex flex-col justify-between text-right text-sm text-gray-500">
//                   <div>
//                     <p>Total Price</p>
//                     <h2 className="text-2xl font-semibold text-primary">{currency} {booking.price}</h2>
//                   </div>
//                   <p className="text-xs mt-3">Booked on {booking.createdAt?.split('T')[0]}</p>
//                 </div>

//                 {/* Review Section */}
//                 {booking.status === 'confirmed' && !booking.rating && (
//                   <div className="md:col-span-4 mt-4 border-t pt-4 text-right">
//                     <button
//                       className="px-4 py-2 bg-[#101049] text-white rounded hover:bg-[#00bfff] hover:text-[#101049] transition"
//                       onClick={() => {
//                         setSelectedBooking(booking)
//                         setShowReviewModal(true)
//                         setRatings({})
//                         setReviews({})
//                       }}
//                     >
//                       Add Review
//                     </button>
//                   </div>
//                 )}

//                 {booking.rating && (
//                   <div className="md:col-span-4 mt-4 border-t pt-4">
//                     <div className="flex gap-2 items-center">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <span
//                           key={star}
//                           className={`text-xl ${booking.rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
//                         >
//                           ★
//                         </span>
//                       ))}
//                     </div>
//                     {booking.review && (
//                       <p className="mt-2 text-gray-600 italic">"{booking.review}"</p>
//                     )}
//                   </div>
//                 )}
//               </motion.div>
//             )
//           ))}
//           {bookings.length === 0 && (
//             <div className="text-center text-gray-500 mt-20">No bookings found.</div>
//           )}
//         </div>
//       </div>

//       {/* Review Modal */}
//       {showReviewModal && selectedBooking && (
//         <div className="fixed inset-0 bg-black bg-blur md:bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-lg p-6 relative">
//             <h2 className="text-2xl font-bold mb-4 text-[#101049]">Rate Your Car Rent Experience</h2>
//             <div className="mb-6 p-4 border border-[#191973] rounded">
//               <div className="flex items-start gap-4 mb-4">
//                 <img
//                   src={selectedBooking.car.image || assets.car_placeholder}
//                   alt={selectedBooking.car.name}
//                   className="w-20 h-20 object-cover rounded"
//                 />
//                 <div>
//                   <h3 className="text-lg font-semibold">{selectedBooking.car.brand} {selectedBooking.car.model}</h3>
//                   <p className="text-sm text-gray-600">{selectedBooking.car.year} • {selectedBooking.car.category}</p>
//                 </div>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-medium">Rating:</label>
//                 <div className="flex gap-2">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <button
//                       key={star}
//                       onClick={() => setRatings(prev => ({
//                         ...prev,
//                         [selectedBooking.car._id]: star
//                       }))}
//                       className={`text-2xl ${ratings[selectedBooking.car._id] >= star ? 'text-yellow-400' : 'text-gray-300'}`}
//                     >
//                       ★
//                     </button>
//                   ))}
//                 </div>
//               </div>
              
//               <div className="mb-4">
//                 <label className="block mb-2 font-medium">Review (max 1000 chars):</label>
//                 <textarea
//                   value={reviews[selectedBooking.car._id] || ''}
//                   onChange={(e) => setReviews(prev => ({
//                     ...prev,
//                     [selectedBooking.car._id]: e.target.value.slice(0, 1000)
//                   }))}
//                   className="w-full p-2 border rounded"
//                   rows="3"
//                   placeholder="Share your experience with this car..."
//                 />
//                 <div className="text-right text-sm text-gray-600">
//                   {1000 - (reviews[selectedBooking.car._id]?.length || 0)} characters remaining
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end gap-4 mt-6">
//               <button
//                 onClick={() => setShowReviewModal(false)}
//                 className="px-4 py-2 border border-[#101049] text-[#101049] rounded hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleReviewSubmit}
//                 className="px-4 py-2 bg-[#101049] text-white rounded hover:bg-[#00bfff] hover:text-[#101049] transition"
//               >
//                 Submit Review
//               </button>
//             </div>
//             <button
//               onClick={() => setShowReviewModal(false)}
//               className="absolute top-2 right-2 text-gray-700 hover:text-red-500"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       )}
//     </motion.div>
//   )
// }

// export default MyBookings

import { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const { backendUrl, user, token, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('/api/bookings/user');
        if (response.data.success) {
          setBookings(response.data.bookings);
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user && token) {
      fetchBookings();
    }
  }, [user, token, backendUrl]);

  const handleSubmitReview = async () => {
    if (!selectedBooking || rating === 0) {
      alert('Please provide a rating');
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post(
        '/api/testimonials/reviews',  // Add your backend URL
        {
          bookingId: selectedBooking._id,
          rating,
          review: reviewText
        },
      );

      if (response.data.success) {
        // Update the booking in state to show it has a review
        setBookings(bookings.map(booking => 
          bookings._id === selectedBooking._id 
            ? { ...booking, hasReview: true, review: response.data.review } 
            : booking
        ));
        setShowReviewModal(false);
        // Optionally show success message
        toast('Review submitted successfully!');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      toast(`Failed to submit review: ${error.response?.data?.message || error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading your bookings...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] py-20 px-6 md:px-16 lg:px-24 xl:px-32"
    >
      <Title 
        title="My Bookings" 
        subTitle="View and manage your car bookings" 
        align="center" 
      />

      <div className="mt-12 space-y-8 max-w-6xl mx-auto">
        {bookings.length === 0 ? (
          <div className="text-center text-gray-500 py-20">
            You don't have any bookings yet.
          </div>
        ) : (
          bookings.map((booking, index) => (
            booking.car && (
              <motion.div
                key={booking._id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white shadow-sm rounded-lg p-6 md:p-8 border border-borderColor grid grid-cols-1 md:grid-cols-4 gap-6 drop-shadow-xl/50"
              >
                {/* Car image & info */}
                <div className="md:col-span-1">
                  <div className="rounded-lg overflow-hidden mb-3">
                    <img
                      src={booking.car.image || assets.car_placeholder}
                      alt={`${booking.car.brand} ${booking.car.model}`}
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                  <h2 className="text-lg font-medium">
                    {booking.car.brand} {booking.car.model}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {booking.car.year} • {booking.car.category} • {booking.car.location}
                  </p>
                </div>

                {/* Booking Info */}
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="px-3 py-1.5 bg-light text-sm rounded">Booking #{index + 1}</span>
                    <span className={`px-3 py-1.5 text-sm rounded-full ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src={assets.calendar_icon_colored} alt="" className="w-4 h-4 mt-1" />
                    <div>
                      <p className="text-gray-500 text-sm">Rental Period</p>
                      <p>{booking.pickupDate?.split('T')[0]} to {booking.returnDate?.split('T')[0]}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src={assets.location_icon_colored} alt="" className="w-4 h-4 mt-1" />
                    <div>
                      <p className="text-gray-500 text-sm">Pick-up Location</p>
                      <p>{booking.car.location}</p>
                    </div>
                  </div>
                </div>

                {/* Price Info */}
                <div className="md:col-span-1 flex flex-col justify-between text-right text-sm text-gray-500">
                  <div>
                    <p>Total Price</p>
                    <h2 className="text-2xl font-semibold text-primary">{currency} {booking.price}</h2>
                  </div>
                  <p className="text-xs mt-3">Booked on {booking.createdAt?.split('T')[0]}</p>
                </div>
                  
                  {booking.status === 'confirmed' && !booking.hasReview && (
                    <button
                      onClick={() => {
                        setSelectedBooking(booking);
                        setRating(0);
                        setReviewText('');
                        setShowReviewModal(true);
                      }}
                      className="w-30 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                      Review
                    </button>
                  )}

                  {booking.hasReview && (
                    <div className="mt-4">
                      <div className="flex items-center">
                        {Array(5).fill(0).map((_, i) => (
                          <img
                            key={i}
                            src={assets.star_icon}
                            alt="star"
                            className={`w-6 h-4 ${i>booking.review?.rating ? 'opacity-100' : 'opacity-30'}`}
                          />
                        ))}
                      </div>
                      {booking.review?.review && (
                        <p className="text-md text-gray-600 mt-1 italic">
                          "{booking.review.review}"
                        </p>
                      )}
                    </div>
                  )}

                </motion.div>
            ))
          )
        )}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Leave a Review</h3>
              <button 
                onClick={() => setShowReviewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-6">
              <h4 className="font-medium mb-2">
                {selectedBooking.car?.brand} {selectedBooking.car?.model}
              </h4>
              <p className="text-sm text-gray-600">
                Rented from {new Date(selectedBooking.pickupDate).toLocaleDateString()} to {new Date(selectedBooking.returnDate).toLocaleDateString()}
              </p>
            </div>

            <div className="mb-6">
              <label className="block font-medium mb-2">Rating: </label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`text-3xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block font-medium mb-2">Review</label>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows="4"
                placeholder="Share your experience with this car..."
                maxLength="500"
              ></textarea>
              <p className="text-xs text-gray-500 mt-1 text-right">
                {reviewText.length}/500 characters
              </p>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowReviewModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReview}
                disabled={submitting || rating === 0}
                className={`px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 ${
                  submitting || rating === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default MyBookings;