"use client";

import { useParams } from 'next/navigation'
import React from 'react'

const page = () => {
    const {reviewId, dessertId} = useParams()
  return (

    <div className="py-12 border-b border-pink-50/50 mt-25">
  <div className="max-w-4xl mx-auto px-6">
    <span className="text-[#8C1007]/50 text-[10px] uppercase tracking-[0.4em] font-medium block mb-2">
      Review Perspective
    </span>

    <h1 className="text-2xl md:text-3xl font-light text-gray-800 font-Marcellus tracking-wide">
      Review <span className="text-[#8C1007]">#{reviewId}</span> 
      <span className="mx-3 text-gray-300">/</span> 
      Dessert <span className="text-[#8C1007]">#{dessertId}</span>
    </h1>

    <div className="flex items-center gap-4 mt-6">
      <div className="h-[1px] w-8 bg-[#8C1007]/30"></div>
      <p className="text-gray-400 text-xs italic tracking-wider">
        Authentication Verified • StrawBaekery Quality Control
      </p>
    </div>
  </div>
</div>
  )
}

export default page