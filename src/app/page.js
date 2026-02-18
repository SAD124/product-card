import ProductCard from '@/components/ProductCard'
import React from 'react'

const Home = () => {
  return (
    <div className='flex gap-6 p-10'>
      <ProductCard
        image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
        title="Smart Watch Series 9 Ultra Edition"
        price={120}
        oldprice={180}
        rating={4.5}
      />
      <ProductCard
        image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
        title="MacBook Air M2 2023"
        price={999}
        rating={4.8}
      />
    </div>
  )
}

export default Home