import { useState, useEffect,useContext } from 'react';
import { assets } from '../assets/assets';
import Title from './Title';
import { motion } from 'framer-motion';
import { AppContext} from '../context/AppContext';
import axios from 'axios';

const Testimonial = () => {
  const { backendUrl } = useContext(AppContext);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  // const fetchTestimonials = async () => {
  //   try {
  //     const { data } = await axios.get(`${backendUrl}/api/testimonials/getreview`);
  //     console.log("API Response:", data);
  //     // Check if data exists in response.data
  //     // if (response.data && response.data.success) {
  //     //   // Try different possible response structures
  //     //   const reviewsData = response.data.reviews || 
  //     //                      response.data.testimonials || 
  //     //                      response.data.data || 
  //     //                      [];
  //     //   setTestimonials(reviewsData);
  //     // } else {
  //     //   console.warn('API call was successful but no data returned');
  //     //   setTestimonials([]);
  //     // }
  //     if (data.success && Array.isArray(data.reviews)) {
  //     setTestimonials(data.reviews);   // ✅ FIXED HERE
  //   } else {
  //     setTestimonials([]);
  //     console.warn("No testimonials found");
  //   }
  

  // } catch (error) {
  //   console.error("Error fetching testimonials:", error);
  // }
  //   // } catch (error) {
  //   //   console.error('Error fetching testimonials:', error);
  //   //   // Check if error has response data
  //   //   if (error.response) {
  //   //     console.error('Error response data:', error.response.data);
  //   //     console.error('Error status:', error.response.status);
  //   //   }
  //   // } 
  //   finally {
  //     setLoading(false);
  //   }
  // };

//   fetchTestimonials();
// }, [backendUrl]); // Make sure backendUrl is properly set in your context

useEffect(() => {
  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/testimonials/getreview`
      );

      console.log("API Response:", res.data);

      if (res.data.success && Array.isArray(res.data.reviews)) {
        setTestimonials(res.data.reviews);
      } else {
        setTestimonials([]);
        console.warn("No testimonials found");
      }
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    } finally {
      setLoading(false);
    }
  };

  if (backendUrl) {
    fetchTestimonials();
  }
}, [backendUrl]);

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

  // return (
  //   <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44 bg-light">
  //     <Title
  //       title="What Our Customers Say"
  //       subTitle="Discover why travelers choose CarRental for their seamless journeys across India."
  //     />
  //     {testimonials.length === 0 ? (
  //       <div className="text-center mt-16 text-gray-500">
  //         No reviews available yet.
  //       </div>
  //     ) : (
  //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
  //         {testimonials.map((testimonials) => (
  //           <motion.div
  //             key={testimonials._id}
  //             initial={{ y: 40, opacity: 0 }}
  //             whileInView={{ y: 0, opacity: 1 }}
  //             transition={{ duration: 0.6 }}
  //             viewport={{ once: true, amount: 0.3 }}
  //             className="bg-white border drop-shadow-xl/50 p-6 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
  //           >
  //             <div className="flex items-center gap-3">
  //               <img
  //                 className="w-12 h-12 rounded-full object-cover"
  //                 src={testimonials.user?.image || "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"}
  //                 alt={testimonials.name}
  //               />
  //               <div>
  //                 <p className="text-lg font-semibold text-gray-900">{testimonials.name}</p>
  //                 <p className="text-sm text-gray-500">{testimonials.location}</p>
  //               </div>
  //             </div>
  //             <div className="flex items-center gap-1 mt-4">
  //               {[1, 2, 3, 4, 5].map((star) => (
  //                 <img
  //                   key={star}
  //                   src={assets.star_icon}
  //                   alt="star"
  //                   className={`w-5 h-5 ${star <= testimonials.rating ? 'opacity-100' : 'opacity-30'}`}
  //                 />
  //               ))}
  //             </div>
  //             <p className="text-gray-600 text-sm mt-4 italic">"{testimonials.review}"</p>
  //             {testimonials.car && (
  //               <p className="text-xs mt-2 text-gray-400">
  //                 Rented: {testimonials.car.brand} {testimonials.car.model}
  //               </p>
  //             )}
  //           </motion.div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );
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
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial._id}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white border drop-shadow-xl/50 p-6 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Top Section */}
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"
                alt="User"
              />

              <div>
                <p className="text-lg font-semibold text-gray-900">
                  Customer Review
                </p>
                <p className="text-sm text-gray-500">
                  Rating: {testimonial.rating}/5
                </p>
              </div>
            </div>

            {/* Star Rating */}
            <div className="flex items-center gap-1 mt-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <img
                  key={star}
                  src={assets.star_icon}
                  alt="star"
                  className={`w-5 h-5 ${
                    star <= testimonial.rating
                      ? "opacity-100"
                      : "opacity-30"
                  }`}
                />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-600 text-sm mt-4 italic">
              "{testimonial.review}"
            </p>

            {/* Car Info */}
            {testimonial.car && (
              <p className="text-xs mt-2 text-gray-400">
                Rented: {testimonial.car.brand}{" "}
                {testimonial.car.model}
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