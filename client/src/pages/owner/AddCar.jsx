// import {useState} from 'react'
// import Title from '../../components/owner/Title'
// import {assets} from '../../assets/assets'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const AddCar = () => {

//   const {axios, currency} = useAppContext();
//   const [image, setImage] = useState(null);
//   const [car, setCar] = useState({
//     brand: '',
//     model: '',
//     year: 0,
//     pricePerDay: 0,
//     category: '',
//     transmission: '',
//     fuel_type: '',
//     seating_capacity: 0,
//     location: '',
//     description: '',
//   });

//   const [isLoading, setIsLoading] = useState(false);

//   const onSubmitHandler = async (e)=>{
//     e.preventDefault()
//     if (isLoading) return null

//     setIsLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('image', image)
//       formData.append('carData', JSON.stringify(car))
//       const {data} = await axios.post('/api/owner/add-car', formData)
//       if(data.success){
//         toast.success(data.message)
//         setImage(null)
//         setCar({
//           brand: '',
//           model: '',
//           year: 0,
//           pricePerDay: 0,
//           category: '',
//           transmission: '',
//           fuel_type: '',
//           seating_capacity: 0,
//           location: '',
//           description: '',
//         })
//       } else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='px-4 py-10 md:px-10 flex-1'>
//       <Title title="Add New Car" subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications." />
//       <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>
//         <div className="flex items-center gap-2 w-full">
//           <label htmlFor="car-image">
//             <img alt="" className="h-14 rounded cursor-pointer" src={image ? URL.createObjectURL(image) : assets.upload_icon} />
//             <input id="car-image" accept="image/*" hidden onChange={e=>setImage(e.target.files[0])} type="file" />
//           </label>
//           <p className="text-sm text-gray-500">Upload a picture of your car</p>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="flex flex-col w-full">
//             <label>Brand</label>
//             <input placeholder="e.g. BMW, Mercedes, Audi..." required className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" type="text" value={car.brand} onChange={e=> setCar({...car, brand: e.target.value})} />
//           </div>
//           <div className="flex flex-col w-full">
//             <label>Model</label>
//             <input placeholder="e.g. X5, E-Class, M4..." required className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" type="text" value={car.model} onChange={e=> setCar({...car, model: e.target.value})} />
//           </div>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           <div className="flex flex-col w-full">
//             <label>Year</label>
//             <input placeholder="2025" required className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" type="text" value={car.year} onChange={e=> setCar({...car, year: e.target.value})} />
//           </div>
//           <div className="flex flex-col w-full">
//             <label>Daily Price ({currency})</label>
//             <input placeholder="100" required="" className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" type="text" value={car.pricePerDay} onChange={e=> setCar({...car, pricePerDay: e.target.value})} />
//           </div>
//           <div className="flex flex-col w-full">
//             <label>Category</label>
//             <select onChange={e=> setCar({...car, category: e.target.value})} value={car.category} className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none">
//               <option value="">Select a category</option>
//               <option value="Sedan">Sedan</option>
//               <option value="SUV">SUV</option>
//               <option value="Van">Van</option>
//             </select>
//           </div>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           <div className="flex flex-col w-full">
//             <label>Transmission</label>
//             <select onChange={e=> setCar({...car, transmission: e.target.value})} value={car.transmission} className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none">
//               <option value="">Select a transmission</option>
//               <option value="Automatic">Automatic</option>
//               <option value="Manual">Manual</option>
//               <option value="Semi-Automatic">Semi-Automatic</option>
//             </select>
//           </div>
//           <div className="flex flex-col w-full">
//             <label>Fuel Type</label>
//             <select onChange={e=> setCar({...car, fuel_type: e.target.value})} value={car.fuel_type} className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none">
//               <option value="">Select a fuel type</option>
//               <option value="Gas">Gas</option>
//               <option value="Diesel">Diesel</option>
//               <option value="Petrol">Petrol</option>
//               <option value="Electric">Electric</option>
//               <option value="Hybrid">Hybrid</option>
//             </select>
//           </div>
//           <div className="flex flex-col w-full">
//             <label>Seating Capacity</label>
//             <input placeholder="4" required className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" type="number" value={car.seating_capacity} onChange={e=> setCar({...car, seating_capacity: e.target.value})} />
//           </div>
//         </div>
//         <div className="flex flex-col w-full">
//           <label>Location</label>
//           <select onChange={e=> setCar({...car, location: e.target.value})} value={car.location} className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none">
//             <option value="">Select a location</option>
//             <option value="Ahmedabad">Ahmedabad</option>
//             <option value="Gandhinagar">Gandhinagar</option>
//             <option value="Surat">Surat</option>
//             <option value="Vadodra">Vadodra</option>
//             <option value="Rajkot">Rajkot</option>
//           </select>
//         </div>
//         <div className="flex flex-col w-full">
//           <label>Description</label>
//           <textarea onChange={e=> setCar({...car, description:e.target.value})} rows="5" placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine." required className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none" value={car.description}>
//           </textarea>
//         </div>
//         <button className="flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer">
//           <img alt="" src={assets.tick_icon} />{isLoading ? 'Adding...' : 'Add New Car'}
//         </button>
//       </form>
//     </div>
//   )
// }

// export default AddCar
import { useState } from 'react';
import Title from '../../components/owner/Title';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AddCar = () => {
  const { axios, currency } = useAppContext();
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 0,
    location: '',
    description: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('carData', JSON.stringify(car));
      const { data } = await axios.post('/api/owner/add-car', formData);
      if (data.success) {
        toast.success(data.message);
        setImage(null);
        setCar({
          brand: '',
          model: '',
          year: 0,
          pricePerDay: 0,
          category: '',
          transmission: '',
          fuel_type: '',
          seating_capacity: 0,
          location: '',
          description: '',
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-4 py-10 md:px-10 flex-1 bg-gradient-to-tr from-indigo-50 via-blue-100 to-white">
      <Title
        title="Add New Car"
        subTitle="List your car with full details, including specifications and pricing."
      />
      <div className="bg-white p-6 md:p-10 rounded-xl shadow-md mt-8">
        <form
          onSubmit={onSubmitHandler}
          className="flex flex-col gap-6 text-sm text-gray-700"
        >
          {/* Image Upload */}
          <div className="flex items-center gap-4">
            <label htmlFor="car-image" className="cursor-pointer">
              <img
                alt=""
                className="h-20 w-32 object-cover rounded border"
                src={image ? URL.createObjectURL(image) : assets.upload_icon}
              />
              <input
                id="car-image"
                accept="image/*"
                hidden
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
              />
            </label>
            <p className="text-gray-500">Click image to upload car photo</p>
          </div>

          {/* Grid Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Brand" value={car.brand} onChange={(val) => setCar({ ...car, brand: val })} />
            <Input label="Model" value={car.model} onChange={(val) => setCar({ ...car, model: val })} />
            <Input label="Year" type="number" value={car.year} onChange={(val) => setCar({ ...car, year: val })} />
            <Input
              label={`Price Per Day (${currency})`}
              type="number"
              value={car.pricePerDay}
              onChange={(val) => setCar({ ...car, pricePerDay: val })}
            />
            <Select
              label="Category"
              options={['Sedan', 'SUV', 'Van']}
              value={car.category}
              onChange={(val) => setCar({ ...car, category: val })}
            />
            <Select
              label="Transmission"
              options={['Automatic', 'Manual', 'Semi-Automatic']}
              value={car.transmission}
              onChange={(val) => setCar({ ...car, transmission: val })}
            />
            <Select
              label="Fuel Type"
              options={['Gas', 'Diesel', 'Petrol', 'Electric', 'Hybrid']}
              value={car.fuel_type}
              onChange={(val) => setCar({ ...car, fuel_type: val })}
            />
            <Input
              label="Seating Capacity"
              type="number"
              value={car.seating_capacity}
              onChange={(val) => setCar({ ...car, seating_capacity: val })}
            />
          </div>

          {/* Location & Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Location"
              options={['Ahmedabad', 'Gandhinagar', 'Surat', 'Vadodra', 'Rajkot']}
              value={car.location}
              onChange={(val) => setCar({ ...car, location: val })}
            />
            <div className="flex flex-col">
              <label className="mb-1">Description</label>
              <textarea
                value={car.description}
                onChange={(e) => setCar({ ...car, description: e.target.value })}
                rows={5}
                placeholder="Describe your car..."
                className="p-3 border border-gray-300 rounded-md resize-none"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dull transition-all w-fit"
          >
            <img alt="" src={assets.tick_icon} />
            {isLoading ? 'Adding...' : 'Add New Car'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Reusable Input Component
const Input = ({ label, value, onChange, type = 'text' }) => (
  <div className="flex flex-col">
    <label className="mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      className="p-3 border border-gray-300 rounded-md"
      placeholder={`Enter ${label.toLowerCase()}`}
    />
  </div>
);

// Reusable Select Component
const Select = ({ label, value, onChange, options }) => (
  <div className="flex flex-col">
    <label className="mb-1">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      className="p-3 border border-gray-300 rounded-md bg-white"
    >
      <option value="">Select {label.toLowerCase()}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default AddCar;
