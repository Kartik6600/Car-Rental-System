import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickupDate, setPickupDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [cars, setCars] = useState([]);

  // ================= FETCH USER =================
  const fetchUser = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/data`);

      if (data.success) {
        setUser(data.user);
        setIsOwner(data.user.role === "owner");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ================= FETCH CARS =================
  const fetchCars = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/cars`);
      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsOwner(false);
    axios.defaults.headers.common["Authorization"] = "";
    toast.success("You have been logged out");
    navigate("/");
  };

  // ================= LOAD TOKEN =================
  useEffect(() => {
  const storedToken = localStorage.getItem("token");

  if (storedToken) {
    setToken(storedToken);
    axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
  }

  fetchCars();
}, []);

  // ================= FETCH USER IF TOKEN =================
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
    }
  }, [token]);

  const value = {
    backendUrl,
    currency,
    navigate,
    axios,

    token,
    setToken,

    user,
    setUser,

    isOwner,
    setIsOwner,

    cars,
    setCars,

    fetchCars,
    fetchUser,
    logout,

    showLogin,
    setShowLogin,

    pickupDate,
    setPickupDate,

    returnDate,
    setReturnDate,
  };

  return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>

  );
};

export default AppContextProvider;
