// import React from 'react'
// import {assets} from '../../assets/assets'
// import { Link } from 'react-router-dom'
// import { useAppContext } from '../../context/AppContext';
// import {motion} from 'motion/react'

// const NavbarOwner = () => {

//     const {user} = useAppContext();

//   return (
//     <motion.div initial={{y: -80, opacity:0}} animate={{y: 0, opacity:1}} transition={{duration:0.5}}
//     className='flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-b border-borderColor relative transition-all'>
//         <Link to='/'>
//             <img src={assets.logo} alt="Logo" className='h-7' />
//         </Link>
//         <p>Welcome, {user?.name || "Owner"}</p>
//     </motion.div>
//   )
// }

// export default NavbarOwner
import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'
import { motion } from 'framer-motion' // Correct import

const NavbarOwner = () => {
  const { user } = useAppContext()

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 md:px-10 py-4 bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] text-md text-gray-800 border-b border-borderColor"
    >
      <Link to="/" className="hover:opacity-80 transition-opacity">
        <img src={assets.logo} alt="Logo" className="h-7 sm:h-8" />
      </Link>

      <p className="drop-shadow-xs/50 sm:text-base text-center sm:text-left">
        👋 Welcome, <span className="font-semibold">{user?.name || 'Owner'}</span>
      </p>
    </motion.div>
  )
}

export default NavbarOwner

