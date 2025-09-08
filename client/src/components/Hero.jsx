// import { useState } from "react";
// import { assets, cityList } from "../assets/assets";
// import { useAppContext } from "../context/AppContext";
// import {motion} from 'motion/react'

// const Hero = () => {
//   const {pickupDate, setPickupDate, returnDate, setReturnDate, navigate} = useAppContext();  
//   const [pickupLocation, setPickupLocation] = useState("");
//   const handleSearch = (e) => {
//     e.preventDefault();
//     navigate('/cars?pickupLocation='+ pickupLocation + '&pickupDate=' + pickupDate + '&returnDate=' + returnDate)
//   }

//   return (
//     <motion.div 
//     initial={{ opacity:0}}
//     animate={{ opacity:1}}
//     transition={{duration: 0.8 }}
//     className="min-h-screen flex flex-col items-center justify-center gap-14 bg-light text-center">
//       <motion.h1 initial={{y: 50, opacity:0}} animate={{y:0, opacity:1}} transition={{duration: 0.8, delay: 0.2 }}
//       className="text-4xl sm:text-5xl sm:mt-10 font-semibold">
//         Car Rental Services
//       </motion.h1>
//       <motion.form initial={{scale: 0.95 , y: 50, opacity:0}} animate={{scale: 1 , y: 0, opacity:1}} transition={{duration: 0.6, delay:0.2 }}
//        onSubmit={handleSearch} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]">
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8">
//           <div className="flex flex-col items-start gap-2">
//             <select
//               required
//               value={pickupLocation}
//               onChange={(e) => setPickupLocation(e.target.value)} transition={{duration: 0.6, delay:0.4 }}
//             >
//               <option value="">Pickup Location</option>
//               {cityList.map((city) => (
//                 <option key={city} value={city}>
//                   {city}
//                 </option>
//               ))}
//             </select>
//             <p className="px-1 text-sm text-gray-500">
//               {pickupLocation ? pickupLocation : "Please select location"}
//             </p>
//           </div>
//           <div className="flex flex-col items-start gap-2">
//             <label htmlFor="pickup-date">Pick-up Date</label>
//             <input
//               value={pickupDate || ''}
//               onChange={(e => setPickupDate(e.target.value))}
//               type="date"
//               id="pickup-date"
//               min={new Date().toISOString().split("T")[0]}
//               className="text-sm text-gray-500"
//               required
//             />
//           </div>
//           <div className="flex flex-col items-start gap-2">
//             <label htmlFor="return-date">Return Date</label>
//             <input
//               value={returnDate || ''}
//               onChange={(e => setReturnDate (e.target.value))}
//               type="date"
//               id="return-date"
//               className="text-sm text-gray-500"
//               required
//             />
//           </div>
//           <motion.button whileHover={{scale:1.05}} whileTap={{scale: 0.95}} 
//           className="flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer">
//             <img
//               alt="search"
//               className="brightness-300"
//               src={assets.search_icon}
//             />
//             Search
//           </motion.button>
//         </div>
//       </motion.form>
//       <motion.img initial={{y:100, opacity:0}} animate={{y:0, opacity:1}} transition={{duration: 0.8, delay:0.6}}
//        src={assets.main_car} alt="car" className="max-h-74" />
//     </motion.div>
//   );
// };

// export default Hero;
import { useState } from "react";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Hero = () => {
  const {pickupDate, setPickupDate, returnDate, setReturnDate, navigate} = useAppContext();  
  const [pickupLocation, setPickupLocation] = useState("");
  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/cars?pickupLocation='+ pickupLocation + '&pickupDate=' + pickupDate + '&returnDate=' + returnDate)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen w-full bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] flex flex-col items-center justify-center px-4 py-12 gap-10 text-center"
    >
      {/* Headline */}
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-5xl font-extrabold text-[#1a2e35] drop-shadow-xl/50"
      >
        Drive Your Dream Ride
      </motion.h1>

      {/* Search Form */}
      <motion.form
        initial={{ scale: 0.95, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onSubmit={handleSearch}
        className="bg-white w-full max-w-5xl rounded-3xl border drop-shadow-lg/50 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
      >
        {/* Location Selector */}
        <div className="w-full md:w-1/4">
          <label className="block mb-1 text-md font-semibold text-gray-700">
            Pickup Location
          </label>
          <select
            required
            value={pickupLocation}
            onChange={(e => setPickupDate(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select city</option>
            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {/* <p className="px-1 text-sm text-gray-500">
            {pickupLocation ? pickupLocation : "Please select location"}
          </p> */}
        </div>
        {/* Pickup Date */}
        <div className="w-full md:w-1/4">
          <label htmlFor="pickup-date" className="block mb-1 text-md font-semibold text-gray-700">
            Pick-up Date
          </label>
          <input
            type="date"
            id="pickup-date"
            value={pickupDate || ''}
            onChange={(e => setPickupDate (e.target.value))}
            min={new Date().toISOString().split("T")[0]}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Return Date */}
        <div className="w-full md:w-1/4">
          <label htmlFor="return-date" className="block mb-1 text-md font-semibold text-gray-700">
            Return Date
          </label>
          <input
            type="date"
            id="return-date"
            value={returnDate || ''}
            onChange={(e => setReturnDate (e.target.value))}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
        >
          <img src={assets.search_icon} alt="search" className="w-5 h-5 brightness-200" />
          Search
        </motion.button>
      </motion.form>
      {/* New Audi Sedan Image */}
      <motion.img
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        src={assets.new_car_1}
        alt="car"
        className="w-full max-w-4xl drop-shadow-xl/70"
      />
    </motion.div>
  );
};

export default Hero;
