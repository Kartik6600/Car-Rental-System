import { useEffect, useState,useContext } from 'react';
import Title from '../../components/owner/Title';
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import {motion} from 'motion/react';

const ManageBookings = () => {
  const { currency, axios } = useContext(AppContext);
  const [bookings, setBookings] = useState([]);

  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/owner');
      if (data.success) {
        setBookings(data.bookings); // use `bookings`, not `booking`
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post('/api/bookings/change-status', { bookingId, status });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} 
    className="px-4 pt-10 md:px-10 w-full bg-gradient-to-tr from-indigo-50 via-blue-100 to-white">
      <Title
        title="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
      />
      <motion.div initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.2}}
       className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6 bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff]">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <motion.thead initial={{ opacity:0}} animate={{ opacity:1}} transition={{duration:0.5, delay:0.2}}
           className="text-gray-700">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium max-md:hidden">Payment</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </motion.thead>
          <motion.tbody initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.5, delay:0.3}}>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => (
                <tr key={index} className="border-t border-borderColor text-gray-500">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={booking.car.image}
                      alt=""
                      className="h-12 w-12 aspect-square rounded-md object-cover"
                    />
                    <p className="text-gray-600 font-medium max-md:hidden">
                      {booking.car.brand} {booking.car.model}
                    </p>
                  </td>
                  <td className="text-gray-600 p-3 max-md:hidden">
                    {booking.pickupDate.split('T')[0]} to {booking.returnDate.split('T')[0]}
                  </td>
                  <td className="text-gray-600 p-3">
                    {currency} {booking.price}
                  </td>
                  <td className="p-3 max-md:hidden">
                    <span className="bg-gray-300 px-3 py-1 rounded-full text-gray-700 text-xs">
                      offline
                    </span>
                  </td>
                  <td className="p-3">
                    {booking.status === 'pending' ? (
                      <select
                        onChange={(e) => changeBookingStatus(booking._id, e.target.value)}
                        value={booking.status}
                        className="px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="confirmed">Confirmed</option>
                      </select>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.status === 'confirmed'
                            ? 'bg-green-200 text-green-800'
                            : 'bg-red-200 text-red-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-400">
                  No bookings found
                </td>
              </tr>
            )}
          </motion.tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};

export default ManageBookings;
