import Image from 'next/image'
import React from 'react'

const ProductCard = ({image, title, price, oldprice, rating}) => {
  return (
    <div className='bg-white shadow-md rounded-xl p-4 w-64 hover:shadow-xl transition duration-300'>
        {/* Image */}
        <Image src={image} alt={title} width={280} height={80} className='mb-3 object-cover rounded-lg'/>

        {/* Title */}
        <h2 className='font-semibold text-gray-800 line-clamp-2'>{title}</h2>

        {/* Rating */}
        <p className='text-yellow-500 mt-1'>⭐ {rating}</p>

        {/* Price-selection */}
        <div className='mt-2 flex items-center gap-2'>
            <span className='text-lg font-bold text-black'>${price}</span>
            <span className='text-sm text-gray-400 line-through'>${oldprice}</span>
        </div>

        {/* button */}
        <button className='mt-4 w-full bg-[#E35336] text-white py-2 rounded-lg hover:bg-[#c9432f] transition'>Add to cart</button>
    </div>
  )
}

export default ProductCard