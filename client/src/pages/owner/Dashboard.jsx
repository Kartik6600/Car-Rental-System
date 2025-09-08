// import {useState, useEffect} from 'react'
// import {assets} from '../../assets/assets'
// import Title from '../../components/owner/Title'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const Dashboard = () => {

//   const {axios, isOwner, currency} = useAppContext();

//   const [data, setData] = useState({
//     totalCars: 0,
//     totalBookings: 0,
//     pendingBookings: 0,
//     completedBookings: 0,
//     recentBookings: [],
//     monthlyRevenue: 0,
//   });

//   // const [data, setData] = useState(initialDashboardData);

//   const dashboardCards = [
//     {title: 'Total Cars', value: data.totalCars, icon: assets.carIconColored},
//     {title: 'Total Bookings', value: data.totalBookings, icon: assets.listIconColored},
//     {title: 'Pending', value: data.pendingBookings, icon: assets.cautionIconColored},
//     {title: 'Confirmed', value: data.completedBookings, icon: assets.listIconColored},
//   ]

//   const fetchDashboardData = async () => {
//     try {
//       const res = await axios.get('/api/owner/dashboard');
//       // console.log('Dashboard API response:', res.data);
//       if (res.data.success) {
//         if (res.data.dashboardData) {
//           setData(prev => ({
//             ...prev,
//             ...res.data.dashboardData
//           }));
//         } else {
//           toast.error('dashboardData missing from response');
//         }
//       } else {
//         toast.error(res.data.message || 'Failed to fetch dashboard data');
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     if(isOwner){
//       fetchDashboardData()
//     }
//   },[isOwner])

//   return (
//     <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}}
//      className='px-4 pt-10 md:px-10 flex-1'>
//         <Title title="Admin Dashboard" subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities" />
//         <motion.div initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.6}}
//          className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl'>
//             {dashboardCards.map((card, index) => (
//               <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.4, delay:0.1*index}}
//               key={index} className='flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor'>
//                 <div>
//                   <h1 className='text-xs text-gray-500'>{card.title}</h1>
//                   <p className='text-lg font-semibold'>{card.value ?? 0}</p> {/* fallback to 0 */}
//                 </div>
//                 <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary/10'>
//                   <img src={card.icon} alt='' className='h-12 w-5' />
//                 </div>
//               </motion.div>
//             ))}

//         </motion.div>
//         <div className='flex flex-wrap items-start gap-6 mb-8 w-full'>
//            <div className='p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full'>
//               <motion.h1 initial={{ opacity:0}} whileInView={{ opacity:1}} transition={{duration:0.5, delay:0.4}}
//               className="text-lg font-medium">Recent Bookings</motion.h1>
//               <motion.p initial={{ opacity:0}} whileInView={{ opacity:1}} transition={{duration:0.5, delay:0.4}} 
//               className="text-gray-500">Latest customer bookings</motion.p>
//               {data.recentBookings?.map((booking, index) => (
//                 <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.4, delay:0.1*index}}
//                  key={index} className='mt-4 flex item-center justify-between'>
//                     <div className='flex item-center gap-2'>
//                       <div className='hidden md:flex item-center justify-center w-12 h-12 rounded-full bg-primary/10'>
//                         <img src={assets.listIconColored} alt="" className='h-12 w-5' />
//                       </div>
//                       <div>
//                         <p>{booking.car.brand} {booking.car.model}</p>
//                         <p className='mt-4 text-sm text-gray-500'>{booking.createdAt.split('T')[0]}</p>
//                       </div>
//                     </div>
//                     <div className='mt-4 flex items-center gap-2 font-medium'>
//                       <p className='text-sm text-gray-500'>{currency}{booking.price}</p>
//                       <p className={`px-3 py-0.5 border border-borderColor rounded-full text-xs ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>{booking.status}</p>
//                     </div>
//                 </motion.div>
//                 ))}
//            </div>
//            <div className='p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs'>
//               <motion.h1 initial={{ opacity:0}} whileInView={{ opacity:1}} transition={{duration:0.5, delay:0.4}} 
//               className="text-lg font-medium">Monthly Revenue</motion.h1>
//               <motion.p initial={{ opacity:0}} whileInView={{ opacity:1}} transition={{duration:0.5, delay:0.4}} 
//                className="text-gray-500">Revenue for current month</motion.p>
//               <motion.p initial={{ opacity:0}} whileInView={{ opacity:1}} transition={{duration:0.5, delay:0.4}}  
//               className="text-3xl mt-6 font-semibold text-primary">{currency}{data.monthlyRevenue}</motion.p>
//            </div>
//         </div>
//     </motion.div>
//   )
// }

// export default Dashboard
import { useState, useEffect } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext()

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
    yearlyRevenue: 0,
  })

  const dashboardCards = [
    { title: 'Total Cars', value: data.totalCars, icon: assets.carIconColored },
    { title: 'Total Bookings', value: data.totalBookings, icon: assets.listIconColored },
    { title: 'Pending', value: data.pendingBookings, icon: assets.cautionIconColored },
    { title: 'Confirmed', value: data.completedBookings, icon: assets.listIconColored },
  ]

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get('/api/owner/dashboard')
      if (res.data.success && res.data.dashboardData) {
        setData(res.data.dashboardData)
      } else {
        toast.error(res.data.message || 'Failed to fetch dashboard data')
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData()
    }
  }, [isOwner])

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className='flex-1 min-h-screen px-4 pt-10 md:px-10 bg-gradient-to-tr from-indigo-50 via-blue-100 to-white'
    >
      <Title
        title='Admin Dashboard'
        subTitle='Monitor total cars, bookings, revenue, and latest activities'
      />

      {/* Dashboard Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-5xl'
      >
        {dashboardCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 * index }}
            className='p-4 flex justify-between items-center rounded-xl border bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] drop-shadow-xl/50'
          >
            <div>
              <h1 className='text-sm text-gray-700'>{card.title}</h1>
              <p className='text-xl font-bold text-gray-800'>{card.value ?? 0}</p>
            </div>
            <div className='w-12 h-12 flex items-center justify-center rounded-full bg-primary/10'>
              <img src={card.icon} alt='' className='w-5 h-5' />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Revenue Cards */}
      <div className='flex flex-wrap gap-6 mb-12 w-full'>
        {/* Recent Bookings */}
        <div className='p-6 border border-borderColor rounded-xl w-full max-w-2xl bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] drop-shadow-xl/50'>
          <motion.h1
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className='text-lg font-semibold text-gray-800'
          >
          Recent Bookings
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className='text-sm text-gray-700'
        >
          Latest customer bookings
        </motion.p>

        {data.recentBookings?.map((booking, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 * index }}
            className='mt-5 flex justify-between items-center border-t pt-4'
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 hidden md:flex'>
                <img src={assets.listIconColored} alt='' className='w-5 h-5' />
              </div>
              <div>
                <p className='text-sm text-gray-700'>
                  {booking.user.name}
                </p>
                <p className='text-sm text-gray-700'>
                  {booking.createdAt?.split('T')[0]}
                </p>
              </div>
            </div>
            <div className='flex items-center gap-3 font-medium'>
              <p className='text-sm text-gray-700'>
                {currency} {booking.price}
              </p>
              <p
                className={`px-3 py-0.5 text-xs rounded-full ${
                  booking.status === 'confirmed'
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800'
                }`}
              >
                {booking.status}
              </p>
            </div>
          </motion.div>
          ))}
        </div>

        {/* Revenue Cards Side by Side */}
        <div className="flex flex-col gap-6 w-full md:w-auto">
          {/* Monthly Revenue */}
          <div className='p-6 flex flex-col justify-between border border-borderColor rounded-xl bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] drop-shadow-xl/50 w-full md:max-w-xs h-40'>
            <motion.h1
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-lg font-semibold text-gray-800'
            >
              Monthly Revenue
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-sm text-gray-700'
            >
              Revenue for this month
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-3xl mt-4 font-bold text-primary'
            >
              {currency} {data.monthlyRevenue}
            </motion.p>
          </div>

          {/* Yearly Revenue */}
          <div className='p-6 flex flex-col justify-between border border-borderColor rounded-xl bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] drop-shadow-xl/50 w-full md:max-w-xs h-40'>
            <motion.h1
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-lg font-semibold text-gray-800'
            >
              Yearly Revenue
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-sm text-gray-700'
            >
              Revenue for this year
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className='text-3xl mt-4 font-bold text-primary'
            >
              {currency} {data.yearlyRevenue}
            </motion.p>
          </div>
        </div>
      </div>
  </motion.div>
  )
}

export default Dashboard
