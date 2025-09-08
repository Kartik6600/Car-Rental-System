// import {motion} from 'motion/react'

// const NewsLetter = () => {
//   return (
//     <motion.div initial={{y:30, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.6, ease:'easeOut'}} viewport={{once:true, amount:0.3}}
//      className="flex flex-col items-center justify-center text-center space-y-2 max-md:px-4 my-10 mb-40">
//         <motion.h1 initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.5, delay:0.2}}
//         className="md:text-4xl text-2xl font-semibold">Never Miss a Deal!</motion.h1>
//         <motion.p initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.5, delay:0.3}}
//          className="md:text-lg text-gray-500/70 pb-8">
//             Subscribe to get the latest offers, new arrivals, and exclusive discounts
//         </motion.p>
//         <motion.form initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.5, delay:0.4}}
//          className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
//             <input
//                 className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
//                 type="text"
//                 placeholder="Enter your email id"
//                 required
//             />
//             <button type="submit" className="md:px-12 px-8 h-full text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer rounded-md rounded-l-none">
//                 Subscribe
//             </button>
//         </motion.form>
//     </motion.div>
//   )
// }

// export default NewsLetter
import { motion } from 'framer-motion';

const NewsLetter = () => {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
      className="flex flex-col items-center justify-center text-center space-y-5 max-md:px-6 px-8 py-16 bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] rounded-2xl max-w-6xl mx-auto mt-16 drop-shadow-xl/50 border"
    >
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="md:text-4xl text-2xl font-semibold text-gray"
      >
        Never Miss a Deal!
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="md:text-lg text-geay/50 pb-4"
      >
        Subscribe to get the latest offers, new arrivals, and exclusive discounts.
      </motion.p>
      <motion.form
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl"
      >
        <input
          className="px-4 py-3 rounded-md w-full border outline-none bg-white text-gray-700 placeholder:text-gray-400"
          type="email"
          placeholder="Enter your email"
          required
        />
        <button
          type="submit"
          className="px-8 py-3 bg-white border text-primary font-medium rounded-md hover:bg-gray-100 transition-all"
        >
          Subscribe
        </button>
      </motion.form>
    </motion.div>
  );
};

export default NewsLetter;
