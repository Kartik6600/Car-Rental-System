// import { useState } from 'react'
// import { assets, menuLinks } from '../assets/assets'
// import { Link, useLocation, useNavigate } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const Navbar = () => {
//     const {setShowLogin, user, logout, isOwner, axios, setIsOwner} = useAppContext()
//     const location = useLocation();
//     const [open, setOpen] = useState(false);
//     const navigate = useNavigate();
//     const changeRole = async ()=>{
//         try {
//             const {data} = await axios.post('/api/owner/change-role')
//             if(data.success){
//                 setIsOwner(true)
//                 toast.success(data.message)
//             } else {
//                 toast.error(error.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     return (
//         <motion.div 
//         initial={{y: -80, opacity:0}}
//         animate={{y: 0, opacity:1}}
//         transition={{duration:0.5}}
//         className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b 
//             border-borderColor relative transition-all ${location.pathname === "/" ? "bg-light" : ""}`}>
//             <Link to='/'>
//                 <motion.img whileHover={{scale:1.05}} src={assets.logo} alt="logo" className="h-8" />
//             </Link>
//             <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 
//                 max-sm:border-t border-borderColor right-0 flex flex-col items-center
//                 sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 
//                 transition-transform duration-300 z-50 
//                 ${location.pathname === "/" ? "bg-light" : "bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
//                 {menuLinks.map((link, index) => (
//                     <Link key={index} to={link.path}>
//                         {link.name}
//                     </Link>
//                 ))}
//                 {/* <div className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
//                     <input type="text" placeholder='Search cars' className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500' />
//                     <img src={assets.search_icon} alt="search" />
//                 </div> */}
//                 <div className='flex max-sm:flex-col items-start sm:items-center gap-6'>
//                     <button onClick={() => isOwner ? navigate('/owner') : changeRole()} className='cursor-pointer'>{isOwner ? 'Dashboard' : 'List Cars'}</button>
//                     <button onClick={() => user ? logout() : setShowLogin(true)} className='cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg'>{user ? 'Logout' : 'Login'}</button>
//                 </div>
//             </div>
//             <button className='sm:hidden cursor-pointer' aria-label="Menu" onClick={() => setOpen(!open)}>
//                 <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
//             </button>
//         </motion.div>
//     )
// }

// export default Navbar
import { useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } = useAppContext();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const changeRole = async () => {
    try {
      const { data } = await axios.post("/api/owner/change-role");
      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const isHome = location.pathname === "/";

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`w-auto z-50 shadow-sm border-b border-gray-400 ${
        isHome ? "" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <motion.img whileHover={{ scale: 1.05 }} src={assets.logo_1} alt="logo" className="object-contain w-20 h-20" />
        </Link>

        {/* Desktop Menu */}
<nav className="hidden sm:flex items-center gap-8 font-medium text-gray-700">
  {menuLinks.map((link, index) => (
    <Link
      key={index}
      to={link.path}
      className="hover:text-teal-600 transition duration-200"
    >
      {link.name}
    </Link>
  ))}
  {isOwner && (
    <div className="flex items-center gap-4 ml-6">
      <button
        onClick={() => navigate("/owner")}
        className="text-sm text-gray-700 hover:text-teal-600 transition"
      >
        Dashboard
      </button>
    </div>
  )}
  <button
    onClick={() => (user ? logout() : setShowLogin(true))}
    className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-4 py-2 rounded-full transition-all text-sm"
  >
    {user ? "Logout" : "Login"}
  </button>
</nav>

        {/* Mobile Menu Icon */}
        <button className="sm:hidden" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
          <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-3/4 h-screen bg-white shadow-lg z-40 p-6 flex flex-col gap-6 text-gray-700 sm:hidden"
          >
            <div className="flex justify-between items-center mb-4">
              <img src={assets.logo} alt="logo" className="h-7" />
              <button onClick={() => setOpen(false)}>
                <img src={assets.close_icon} alt="close" className="h-5 w-5" />
              </button>
            </div>

            {menuLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className="text-base font-medium hover:text-teal-600 transition"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <hr className="border-gray-200" />

            <button
              onClick={() => {
                setOpen(false);
                isOwner ? navigate("/owner") : changeRole();
              }}
              className="text-left text-sm hover:text-teal-600"
            >
              {isOwner ? "Go to Dashboard" : "List Your Car"}
            </button>

            <button
              onClick={() => {
                setOpen(false);
                user ? logout() : setShowLogin(true);
              }}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-4 py-2 rounded-full text-sm transition"
            >
              {user ? "Logout" : "Login"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

