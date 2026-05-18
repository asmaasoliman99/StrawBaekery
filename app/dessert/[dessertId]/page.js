"use client";

import { useParams } from 'next/navigation'
import React from 'react'

const page = () => {
  const {dessertId} = useParams()

  return (
    <div className="flex justify-center items-center py-10 mt-20">
  <div className="bg-white border-l-8 border-[#8C1007] shadow-md rounded-2xl p-8 max-w-md w-full text-center transform hover:scale-105 transition-transform">
    <span className="text-sm uppercase tracking-widest text-gray-400 font-bold">Product ID: {dessertId}</span>
    <h2 className="text-3xl font-bold text-[#8C1007] mt-2 font-Marcellus">Dessert Details</h2>
    <div className="h-1 w-20 bg-pink-100 mx-auto mt-4 rounded-full"></div>
  </div>
</div>
  )
}

export default page