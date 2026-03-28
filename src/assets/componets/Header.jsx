import React,{useState} from 'react';
import { NavLink } from 'react-router-dom';


const Navbar = () => {
  const activeClass = "text-white border-b-2 border-white pb-1 font-bold";
  const normalClass = "text-blue-100 hover:text-white transition-all duration-200 font-medium";
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-black text-white tracking-tighter cursor-pointer">
              MY<span className="text-yellow-400">STORE</span>
            </h1>
          </div>
          <div className=" hidden md:flex justify-around space-x-8 items-center">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? activeClass : normalClass}
            >
              Home
            </NavLink>

            <NavLink 
              to="/store" 
              className={({ isActive }) => isActive ? activeClass : normalClass}
            >
              Store
            </NavLink>

            <NavLink 
              to="/login" 
              className="bg-white text-blue-600 px-5 py-2 rounded-full font-bold hover:bg-yellow-400 hover:text-gray-900 transition-colors duration-300 shadow-md"
            >
              Login
            </NavLink>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white focus:outline-none p-2"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-blue-700 pb-4 px-2 space-y-2 animate-fade-in-down">
            <NavLink 
              to="/" 
              onClick={() => setIsOpen(false)} 
              className="block px-3 py-2 text-white hover:bg-blue-500 rounded-md"
            >
              Home
            </NavLink>
            <NavLink 
              to="/store" 
              onClick={() => setIsOpen(false)} 
              className="block px-3 py-2 text-white hover:bg-blue-500 rounded-md"
            >
              Store
            </NavLink>
            <NavLink 
              to="/login" 
              onClick={() => setIsOpen(false)} 
              className="block px-3 py-2 bg-yellow-400 text-blue-900 font-bold rounded-md text-center"
            >
              Login
            </NavLink>
          </div>
          )}
      </nav>
      </header>
  );
};

export default Navbar;