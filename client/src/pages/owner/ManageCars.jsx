// import { useState, useEffect } from 'react'
// import Title from '../../components/owner/Title'
// import { assets } from '../../assets/assets'
// import {useAppContext} from '../../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const ManageCars = () => {

//   const {isOwner, axios, currency} = useAppContext();
//   const [cars, setCars] = useState([])
//   const fetchOwnercars = async ()=>{
//     try {
//       const {data} = await axios.get('/api/owner/cars')
//       if(data.success){
//         setCars(data.cars)
//       } else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const toggleAvailability = async (carId)=>{
//     try {
//       const {data} = await axios.post('/api/owner/toggle-car', {carId})
//       if(data.success){
//         toast.success(data.message)
//         fetchOwnercars()
//       } else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const deleteCar = async (carId)=>{
//     try {
//       const confirm = window.confirm('Are you sure you want to delete this car?')
//       if(!confirm) return null
//       const {data} = await axios.post('/api/owner/delete-car', {carId})
//       if(data.success){
//         toast.success(data.message)
//         fetchOwnercars()
//       } else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(()=>{
//     isOwner && fetchOwnercars()
//   },[isOwner])

//   return (
//     <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} 
//     className='px-4 pt-10 md:px-10 w-full bg-gradient-to-tr from-indigo-50 via-blue-100 to-white'>
//       <Title title="Manage Cars" subTitle="View all listed cars, update their details, or remove them from the booking platform." />
//       <motion.div initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
//       className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6 bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff]">
//         <table className="w-full border-collapse text-left text-sm text-gray-700">
//           <motion.thead initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
//           className="text-gray-700">
//             <tr>
//               <th className="p-3 font-medium">Car</th>
//               <th className="p-3 font-medium max-md:hidden">Category</th>
//               <th className="p-3 font-medium">Price</th>
//               <th className="p-3 font-medium max-md:hidden">Status</th>
//               <th className="p-3 font-medium">Actions</th>
//             </tr>
//           </motion.thead>
//           <motion.tbody initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.5, delay:0.3}}>
//             {cars.map((car, index)=>(
//               <tr key={index} className='border-t border-borderColor'>
//                 <td className='p-3 flex item-center gap-3'>
//                   <img src={car.image} alt="" className='h-12 w-12 aspect-square rounded-md object-cover' />
//                   <div className='mt-2 max-md:hidden'>
//                     <p className='font-medium'>{car.brand} {car.model}</p>
//                     <p className='text-xs text-gray-600'>{car.seating_capacity} • {car.transmission}</p>
//                   </div>
//                 </td>
//                 <td className='p-3 max-md:hidden'>{car.category}</td>
//                 <td className='p-3'>{currency} {car.pricePerDay}/day</td>
//                 <td className='p-3 max-md:hidden'>
//                   <span className={`px-3 py-1 rounded-full text-sm ${
//                     car.isAvailable ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
//                     {car.isAvailable ? "Available" : "Unavailable"}
//                   </span>
//                 </td>
//                 <td className='flex item-center p-3'>
//                   <img onClick={()=> toggleAvailability(car._id)} src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} alt="" className='cursor-pointer'/>
//                   <img onClick={()=> updateCar(car._id)} src={assets.update_icon} alt="" className='cursor-pointer'/>
//                   <img onClick={()=> deleteCar(car._id)} src={assets.delete_icon} alt="" className='cursor-pointer'/>
//                 </td>
//               </tr>
//             ))}
//           </motion.tbody>
//         </table>
//       </motion.div>
//     </motion.div>
//   )
// }

// export default ManageCars
import { useState, useEffect } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import {useAppContext} from '../../context/AppContext'
import toast from 'react-hot-toast'
import {motion} from 'motion/react'
import { FaRegEdit } from "react-icons/fa";


const ManageCars = () => {
  const {isOwner, axios, currency} = useAppContext();
  const [cars, setCars] = useState([]);
  const [editCar, setEditCar] = useState(null);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    pricePerDay: '',
    // Add other fields as needed
  });

  const fetchOwnercars = async () => {
    try {
      const {data} = await axios.get('/api/owner/cars')
      if(data.success){
        setCars(data.cars)
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleAvailability = async (carId) => {
    try {
      const {data} = await axios.post('/api/owner/toggle-car', {carId})
      if(data.success){
        toast.success(data.message)
        fetchOwnercars()
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteCar = async (carId) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this car?')
      if(!confirm) return null
      const {data} = await axios.post('/api/owner/delete-car', {carId})
      if(data.success){
        toast.success(data.message)
        fetchOwnercars()
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleEditClick = (car) => {
    setEditCar(car._id);
    setFormData({
      brand: car.brand,
      model: car.model,
      pricePerDay: car.pricePerDay,
      // Initialize other fields here
    });
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  const handleUpdateCar = async (carId) => {
    try {
      const {data} = await axios.post('/api/owner/update-car', {
        carId,
        ...formData
      });
      
      if(data.success){
        toast.success(data.message);
        setEditCar(null);
        fetchOwnercars();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  const handleCancelEdit = () => {
    setEditCar(null);
  }

  useEffect(() => {
    isOwner && fetchOwnercars();
  }, [isOwner]);

  return (
    <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} 
    className='px-4 pt-10 md:px-10 w-full bg-gradient-to-tr from-indigo-50 via-blue-100 to-white'>
      <Title title="Manage Cars" subTitle="View all listed cars, update their details, or remove them from the booking platform." />
      <motion.div initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
      className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6 bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff]">
        <table className="w-full border-collapse text-left text-sm text-gray-700">
          <motion.thead initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
          className="text-gray-700">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium max-md:hidden">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </motion.thead>
          <motion.tbody initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.5, delay:0.3}}>
            {cars.map((car, index) => (
              <tr key={index} className='border-t border-borderColor'>
                <td className='p-3 flex item-center gap-3'>
                  <img src={car.image} alt="" className='h-12 w-12 aspect-square rounded-md object-cover' />
                  <div className='mt-2 max-md:hidden'>
                    {editCar === car._id ? (
                      <input
                        type="text"
                        name="brand"
                        value={formData.brand}
                        onChange={handleInputChange}
                        className="border p-1 rounded w-24"
                      />
                    ) : (
                      <p className='font-medium'>{car.brand} {car.model}</p>
                    )}
                    <p className='text-xs text-gray-600'>{car.seating_capacity} • {car.transmission}</p>
                  </div>
                </td>
                <td className='p-3 max-md:hidden'>{car.category}</td>
                <td className='p-3'>
                  {editCar === car._id ? (
                    <input
                      type="text"
                      name="pricePerDay"
                      value={formData.pricePerDay}
                      onChange={handleInputChange}
                      className="border p-1 rounded w-20"
                    />
                  ) : (
                    `${currency} ${car.pricePerDay}/day`
                  )}
                </td>
                <td className='p-3 max-md:hidden'>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    car.isAvailable ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                    {car.isAvailable ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className='flex item-center p-3 gap-2'>
                  {editCar === car._id ? (
                    <>
                      <button 
                        onClick={() => handleUpdateCar(car._id)}
                        className="bg-blue-500 text-white p-1 rounded text-xs"
                      >
                        Save
                      </button>
                      <button 
                        onClick={handleCancelEdit}
                        className="bg-gray-500 text-white p-1 rounded text-xs"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <img onClick={()=> toggleAvailability(car._id)} src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} alt="" className='cursor-pointer'/>
                      <img onClick={()=> updateCar(car._id)} src={assets.update_icon} alt="" className='cursor-pointer'/>
                      <img onClick={()=> deleteCar(car._id)} src={assets.delete_icon} alt="" className='cursor-pointer'/>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </motion.tbody>
        </table>
      </motion.div>
    </motion.div>
  )
}

export default ManageCars