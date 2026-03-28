import React, { useContext } from 'react'
import {ContextStore} from '../Context/Contextapi'
import ProductCard from './Item';

function Store() {

  const {loading,data} = useContext(ContextStore)
  console.log(loading,data);
  

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    {/* Header Section */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 border-b border-gray-200 pb-6">
      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
        Trending Products
      </h1>
      <p className="mt-2 md:mt-0 text-gray-500 font-medium">
        Showing {data.length} items
      </p>
    </div>

    {/* Responsive Grid Container */}
    <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
      {data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
</div>
  )
}

export default Store