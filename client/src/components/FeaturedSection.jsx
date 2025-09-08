// import Title from './Title'
// import CarCard from './CarCard'
// import { assets } from '../assets/assets'
// import { useAppContext } from '../context/AppContext'
// import {motion} from 'motion/react'

// const FeaturedSection = () => {

    
//     const {cars, navigate} = useAppContext();

//   return (
//     <motion.div initial={{y:40, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:1, ease:"easeOut"}}
//      className='flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32'>
//         <motion.div initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:1, delay:0.5}}>
//             <Title title='Featured Vehicles' subTitle='Explore our selection of premium vehicles available for your next adventure.' />
//         </motion.div>
//         <motion.div initial={{y:100, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:1, delay:0.5}}
//         className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18'>
//             {
//                 cars.slice(0,6).map((car)=> (
//                     <motion.div initial={{scale:0.95, opacity:0}} whileInView={{scale: 1 , opacity:1}} transition={{duration:0.4, ease:"easeOut"}}
//                     key={car._id}>
//                         <CarCard car={car} />
//                     </motion.div>
//                 ))
//             }
//         </motion.div>
//         <motion.button initial={{y:20, opacity:0}} whileInView={{y:0 , opacity:1}} transition={{duration:0.4, delay:0.6}}
//          onClick={() => { navigate('/cars'); scrollTo(0,0); }} className='flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-18 cursor-pointer'>
//             Explore all cars <img src={assets.arrow_icon} alt='arrow' />
//         </motion.button>
//     </motion.div>
//   )
// }

// export default FeaturedSection
import Title from './Title';
import CarCard from './CarCard';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

const FeaturedSection = () => {
  const { cars, navigate } = useAppContext();

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="flex flex-col items-center bg-light py-24 px-6 md:px-16 lg:px-24 xl:px-32"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Title
          title="Featured Vehicles"
          subTitle="Explore our selection of premium vehicles available for your next adventure."
        />
      </motion.div>

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16"
      >
        {cars.slice(0, 6).map((car) => (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            key={car._id}
            className="bg-white rounded-2xl border shadow-xl/50 hover:shadow-lg transition-shadow"
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        onClick={() => {
          navigate('/cars');
          scrollTo(0, 0);
        }}
        className="mt-12 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all text-gray rounded-full font-medium shadow transition"
      >
        Explore All Cars
        <img src={assets.arrow_icon} alt="arrow" className="w-4 h-4 " />
      </motion.button>
    </motion.div>
  );
};

export default FeaturedSection;
