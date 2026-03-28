import React, { useContext } from 'react'; // useContext ko curly braces mein add karein
import { Navigate } from "react-router-dom"
import {ContextStore} from '../Context/Contextapi'

const Protected = ({children})=>{
    const {isLoggedIn} = useContext(ContextStore)

    if(!isLoggedIn){
        return <Navigate to={'/login'} replace />
    }
    return children
}

export default Protected