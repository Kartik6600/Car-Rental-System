import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { motion } from 'framer-motion'
import { useContext } from 'react'

const NavbarOwner = () => {
  const { user } = useContext(AppContext)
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

