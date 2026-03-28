import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative bg-blue-600 py-20 px-4 flex flex-col items-center justify-center text-center text-white overflow-hidden">
        {/* Background Decor (Optional) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Welcome to <span className="text-yellow-400">My Store</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed">
            Discover the latest trends in fashion, electronics, and jewelry. 
            Quality products delivered right to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/store" 
              className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl"
            >
              Shop Now
            </Link>
            <Link 
              to="/login" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all shadow-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features/Benefits Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Why Choose Us?</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {/* Feature 1 */}
          <div className="p-8 border rounded-2xl hover:border-blue-500 transition-colors group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Quality Products</h3>
            <p className="text-gray-600">Hum hamesha best quality aur original products hi apne store par list karte hain.</p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 border rounded-2xl hover:border-blue-500 transition-colors group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Fast Delivery</h3>
            <p className="text-gray-600">Aapka order 2-3 dino ke andar aap tak pahunch jayega, woh bhi full safety ke saath.</p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 border rounded-2xl hover:border-blue-500 transition-colors group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Best Prices</h3>
            <p className="text-gray-600">Market se behtar prices aur exciting offers aapko har shopping par milenge.</p>
          </div>
        </div>
      </section>

      {/* 3. Simple Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center border-t border-gray-800">
        <p>© 2026 My Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;