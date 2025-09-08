// import {useEffect, useState} from 'react'
// import {assets} from '../assets/assets'
// import CarCard from '../components/CarCard'
// import { useSearchParams } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'
// import Title from '../components/Title'

// const Cars = () => {
//   //getting search params 
//   const [searchParams] = useSearchParams();
//   const pickupLocation = searchParams.get('pickupLocation')
//   const pickupDate = searchParams.get('pickupDate')
//   const returnDate = searchParams.get('returnDate')
//   const {cars, axios} = useAppContext(); 
//   const [input, setInput] = useState('');
//   const isSearchData = pickupLocation && pickupDate && returnDate;
//   const [filteredcars, setFilteredCars] = useState([]);
  
//   const applayFilter = async () =>{
//     if(input === ''){
//       setFilteredCars(cars)
//       return null
//     }
//     const filtered = cars.slice().filter((car)=>{
//       return car.brand.toLowerCase().includes(input.toLowerCase())
//       || car.model.toLowerCase().includes(input.toLowerCase())
//       || car.category.toLowerCase().includes(input.toLowerCase())
//       || car.transmission.toLowerCase().includes(input.toLowerCase())
//     })
//     setFilteredCars(filtered)
//   }
  
//   const searchCarAvailability = async () =>{
//     const {data} = await axios.post('/api/bookings/check-availability', {location: pickupLocation, pickupDate, returnDate})
//     if(data.success){
//       setFilteredCars(data.availableCars)
//       if(data.availableCars.length === 0){
//         toast('No cars available')
//       }
//       return null
//     }
//   }

//   useEffect(()=>{
//     isSearchData && searchCarAvailability()
//   },[])

//   useEffect(()=>{
//     cars.length > 0 && !isSearchData && applayFilter()
//   },[input, cars])

//   return (
//     <div>
//       <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}}
//       className='flex flex-col items-center py-20 bg-light max-md:px-4'>
//           <Title title='Available Cars' subTitle='Browse our selection of premium vehicles available for your next adventure' />
//           <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.5, delay:0.3}}
//           className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow">
//             <img alt="" className="w-4.5 h-4.5 mr-2" src={assets.search_icon}/>
//             <input onChange={(e)=>setInput(e.target.value)} value={input} placeholder="Search by make, model, or features" className="w-full h-full outline-none text-gray-500" type="text" />
//             <img alt="" className="w-4.5 h-4.5 ml-2" src={assets.filter_icon}/>
//           </motion.div> 
//       </motion.div>
//       <motion.div initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
//        className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
//         <p className="text-gray-500 xl:px-20 max-w-7xl mx-auto">Showing {filteredcars.length} Cars</p>
//         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
//           {filteredcars.map((car, index) => (
//             <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.4, delay:0.1*index}}
//              key={index}>
//               <CarCard car={car} />
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// export default Cars
import { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import CarCard from '../components/CarCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'
import Title from '../components/Title'

const Cars = () => {
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')
  const { cars, axios } = useAppContext()
  const [input, setInput] = useState('')
  const isSearchData = pickupLocation && pickupDate && returnDate
  const [filteredcars, setFilteredCars] = useState([])

  const applayFilter = async () => {
    if (input === '') {
      setFilteredCars(cars)
      return
    }
    const filtered = cars.slice().filter((car) => {
      return (
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase())
      )
    })
    setFilteredCars(filtered)
  }

  const searchCarAvailability = async () => {
    const { data } = await axios.post('/api/bookings/check-availability', {
      location: pickupLocation,
      pickupDate,
      returnDate,
    })
    if (data.success) {
      setFilteredCars(data.availableCars)
      if (data.availableCars.length === 0) {
        toast('No cars available')
      }
    }
  }

  useEffect(() => {
    isSearchData && searchCarAvailability()
  }, [])

  useEffect(() => {
    cars.length > 0 && !isSearchData && applayFilter()
  }, [input, cars])

  return (
    <div className="bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] min-h-screen pt-10">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center max-md:px-4"
      >
        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles available for your next adventure"
        />

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full drop-shadow-xl/50"
        >
          <img
            alt=""
            className="w-4.5 h-4.5 mr-2"
            src={assets.search_icon}
          />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            placeholder="Search by make, model, or features"
            className="w-full h-full outline-none text-gray-500"
            type="text"
          />
          <img
            alt=""
            className="w-4.5 h-4.5 ml-2"
            src={assets.filter_icon}
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10 pb-20"
      >
        <p className="text-white xl:px-20 max-w-7xl mx-auto">
          Showing {filteredcars.length} Cars
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto">
          {filteredcars.map((car, index) => (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              key={index}
              className='rounded-2xl border shadow-xl/50'
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Cars
