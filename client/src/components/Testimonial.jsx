
// import { assets } from '../assets/assets';
// import Title from './Title';
// import {motion} from 'motion/react'

// const Testimonial = () => {

//   const testimonials = [
//         { name: "Kishan Patel", location: "Gandhinagar", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", testimonial: "I've rented cars from various companies, but the experience with CarRental was exceptional." },
//         { name: "Krunal Patel", location: "Vadodra", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200", testimonial: "CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!" },
//         { name: "Aastha Patel", location: "Rajkot", image: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200", testimonial: "I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service." }
//     ]; 

//   return (
//     <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
//         <Title title="What our Customer Say" subTitle="Discover why discerning travelers choose StayVenture for their luxury accommodations around the world." />
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18">
//             {testimonials.map((testimonial, index) => (
//                 <motion.div initial={{y:40, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.6, delay:index*0.2, ease:'easeOut'}} viewport={{once:true, amount:0.3}}
//                 key={index} className="bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500">
//                     <div className="flex items-center gap-3">
//                         <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
//                         <div>
//                             <p className="text-xl">{testimonial.name}</p>
//                             <p className="text-gray-500">{testimonial.location}</p>
//                         </div>
//                     </div>
//                     <div className="flex items-center gap-1 mt-4">
//                         {Array(5).fill(0).map((_, index) => (
//                             <img  key={index} src={assets.star_icon} alt="star" className="w-5 h-5" />
//                         ))}
//                     </div>
//                     <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.testimonial}"</p>
//                 </motion.div>
//             ))}
//         </div>
//     </div>
//   )
// }

// export default Testimonial



// import { assets } from '../assets/assets';
// import Title from './Title';
// import { motion } from 'framer-motion';

// const Testimonial = () => {
//   const testimonials = [
//     {
//       name: "Kishan Patel",
//       location: "Gandhinagar",
//       image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
//       testimonial: "I've rented cars from various companies, but the experience with CarRental was exceptional.",
//     },
//     {
//       name: "Krunal Patel",
//       location: "Vadodra",
//       image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
//       testimonial: "CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!",
//     },
//     {
//       name: "Aastha Patel",
//       location: "Rajkot",
//       image: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200",
//       testimonial: "I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service.",
//     },
//   ];

//   return (
//     <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44 bg-light">
//       <Title
//         title="What Our Customers Say"
//         subTitle="Discover why travelers choose CarRental for their seamless journeys across India."
//       />
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
//         {testimonials.map((testimonial, index) => (
//           <motion.div
//             key={index}
//             initial={{ y: 40, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
//             viewport={{ once: true, amount: 0.3 }}
//             className="bg-white border drop-shadow-xl/50 p-6 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
//           >
//             <div className="flex items-center gap-3">
//               <img
//                 className="w-12 h-12 rounded-full object-cover"
//                 src={testimonial.image}
//                 alt={testimonial.name}
//               />
//               <div>
//                 <p className="text-lg font-semibold text-gray-900">{testimonial.name}</p>
//                 <p className="text-sm text-gray-500">{testimonial.location}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-1 mt-4">
//               {Array(5)
//                 .fill(0)
//                 .map((_, starIndex) => (
//                   <img
//                     key={starIndex}
//                     src={assets.star_icon}
//                     alt="star"
//                     className="w-5 h-5"
//                   />
//                 ))}
//             </div>
//             <p className="text-gray-600 text-sm mt-4 italic">"{testimonial.testimonial}"</p>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Testimonial;
import { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import Title from './Title';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import axios from 'axios';

const Testimonial = () => {
  const { backendUrl } = useAppContext();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchTestimonials = async () => {
    try {
      const response = await axios.get('/api/testimonials/getreview');
      
      // Check if data exists in response.data
      if (response.data && response.data.success) {
        // Try different possible response structures
        const reviewsData = response.data.reviews || 
                           response.data.testimonials || 
                           response.data.data || 
                           [];
        setTestimonials(reviewsData);
      } else {
        console.warn('API call was successful but no data returned');
        setTestimonials([]);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      // Check if error has response data
      if (error.response) {
        console.error('Error response data:', error.response.data);
        console.error('Error status:', error.response.status);
      }
    } finally {
      setLoading(false);
    }
  };

  fetchTestimonials();
}, [backendUrl]); // Make sure backendUrl is properly set in your context

  if (loading) {
    return (
      <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44 bg-light">
        <Title
          title="What Our Customers Say"
          subTitle="Discover why travelers choose CarRental for their seamless journeys across India."
        />
        <div className="flex justify-center mt-16">
          <div className="animate-pulse">Loading testimonials...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44 bg-light">
      <Title
        title="What Our Customers Say"
        subTitle="Discover why travelers choose CarRental for their seamless journeys across India."
      />
      {testimonials.length === 0 ? (
        <div className="text-center mt-16 text-gray-500">
          No reviews available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {testimonials.map((testimonials) => (
            <motion.div
              key={testimonials._id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white border drop-shadow-xl/50 p-6 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <img
                  className="w-12 h-12 rounded-full object-cover"
                  src={testimonials.user?.image || "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"}
                  alt={testimonials.name}
                />
                <div>
                  <p className="text-lg font-semibold text-gray-900">{testimonials.name}</p>
                  <p className="text-sm text-gray-500">{testimonials.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <img
                    key={star}
                    src={assets.star_icon}
                    alt="star"
                    className={`w-5 h-5 ${star <= testimonials.rating ? 'opacity-100' : 'opacity-30'}`}
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm mt-4 italic">"{testimonials.review}"</p>
              {testimonials.car && (
                <p className="text-xs mt-2 text-gray-400">
                  Rented: {testimonials.car.brand} {testimonials.car.model}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Testimonial;