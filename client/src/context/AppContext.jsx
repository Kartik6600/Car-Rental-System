import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import {toast} from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const navigate = useNavigate()
    const currency = import.meta.env.VITE_CURRENCY
    const [token, setToken] = useState(null)
    const [user, setUser] = useState(null)
    const [isOwner, setIsOwner] = useState(false)
    const [showLogin, setShowLogin] = useState(false)
    const [pickupDate, setPickupDate] = useState(null)
    const [returnDate, setReturnDate] = useState(null)
    const [cars, setCars] = useState([])

    // Check user logged in
    const fetchUser = async () =>{
        try {
            const {data} = await axios.get('/api/user/data')
            if(data.success){
                setUser(data.user)
                setIsOwner(data.user.role === 'owner')
            } else {
                navigate('/')
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    //Fetch all cars
    const fetchCars = async () => {
        try {
            const {data} = await axios.get('/api/user/cars')
            data.success ? setCars(data.cars) : toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    //User Logged out 
    const logout = async () => {
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
        setIsOwner(false)
        axios.defaults.headers.common['Authorization'] = ''
        toast.success("You have been logged out")
    }

    // reterive the token from localstorage
    useEffect(()=>{
        const token = localStorage.getItem('token')
        setToken(token)
        fetchCars()
    },[])

    // fetch user data token is available
    useEffect(()=>{
        if(token){
            axios.defaults.headers.common['Authorization'] = `${token}`;
            fetchUser()
        }
    },[token])



    return (<AppContext.Provider value = {{
        navigate, currency, axios, user, setUser, token, setToken,
        isOwner, setIsOwner, cars, setCars, logout, fetchCars, fetchUser,backendUrl,
        showLogin, setShowLogin, pickupDate, setPickupDate, returnDate, setReturnDate
    }}>
        { children }
    </AppContext.Provider>)
}

export const useAppContext = () => {
    return useContext(AppContext)
}