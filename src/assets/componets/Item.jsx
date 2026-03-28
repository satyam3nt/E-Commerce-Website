import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className="w-64 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 p-4 flex flex-col items-center">
      <div className="h-40 w-full flex items-center justify-center p-2">
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-full object-contain"
        />
      </div>
      
      <div className="mt-4 text-center flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 h-10">
          {product.title}
        </h3>
        <p className="text-xl font-bold text-green-600 mt-2">
          ${product.price}
        </p>
        <button className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;