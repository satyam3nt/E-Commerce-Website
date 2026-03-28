import { useEffect, useState } from "react";
import { createContext } from "react";
import axois from 'axios'


export const ContextStore = createContext([])

const ContextProvider = ({children})=>{

    const [data,setData] = useState([])
    const [isLoggedIn,setIsLoggedIn] = useState(false)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const fetch = async()=>{
            const res = await axois.get('https://fakestoreapi.com/products')
            setLoading(false)
            setData(res.data)
        }
        fetch()
    },[])

    return(
        <ContextStore.Provider value={{loading,isLoggedIn,setIsLoggedIn,data}}>
            {children}
        </ContextStore.Provider>
    )
}

export default ContextProvider