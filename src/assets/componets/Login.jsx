import React,{useContext} from 'react'
import {ContextStore} from '../Context/Contextapi'
import { useNavigate } from 'react-router-dom'

function Login() {

    const {setIsLoggedIn} = useContext(ContextStore)
    const navigate = useNavigate()
    const handle = (e)=>{
        e.preventDefault()
        setIsLoggedIn(true)
        navigate('/store')
    }

  return (
    <div>
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
                <p className="text-gray-600 mb-8">Sign in to your account</p>
                
                <form className="space-y-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <label className="flex items-center">
                            <input type="checkbox" className="w-4 h-4 text-blue-500" />
                            <span className="ml-2 text-gray-600 text-sm">Remember me</span>
                        </label>
                        <a href="#" className="text-blue-500 text-sm hover:underline">Forgot password?</a>
                    </div>
                    
                    <button
                        type="submit"
                        onClick={(e)=>handle(e)}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105"
                    >
                        Sign In
                    </button>
                </form>
                
                <p className="text-center text-gray-600 mt-6">
                    Don't have an account? <a href="#" className="text-blue-500 font-medium hover:underline">Sign up</a>
                </p>
            </div>
        </div>
    </div>
  )
}

export default Login