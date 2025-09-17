import { assets } from '../assets/assets';
import { motion } from 'framer-motion';

const Banner = () => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mt-5 mb-5 flex flex-col md:flex-row items-center justify-between px-6 sm:px-8 md:px-14 py-10 w-full bg-light text-gray-800 max-w-7xl mx-auto rounded-2xl border drop-shadow-xl/50 overflow-hidden"
    >
      {/* Left Side Text */}
      <div className="flex-1 w-full md:pr-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Do You Own a Luxury Car?
        </h2>
        <p className="mt-2 text-gray-700">
          Monetize your vehicle effortlessly by listing it on CarRental.
        </p>
        <p className="mt-1 max-w-xl text-gray-600">
          We take care of insurance, driver verification and secure payments — so you can earn passive income, stress-free.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 px-6 py-2 bg-primary hover:bg-primary-dull text-white text-sm rounded-lg shadow transition-all"
        >
          List your car
        </motion.button>
      </div>

      {/* Right Side Image */}
      <motion.img
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        alt="Luxury Car"
        className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-xs mt-8 md:mt-0 object-contain"
        src={assets.banner_car_image}
      />
    </motion.div>
  );
};

export default Banner;

