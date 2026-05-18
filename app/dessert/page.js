"use client";
import React, { useEffect, useState } from 'react'
import { Marcellus } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';

const marcellus = Marcellus({ 
  subsets: ['latin'], 
  weight: '400' 
});

//CSR
export default function Page() {
  const [dessert, setDessert] = useState([])
  const [loading, setLoading] = useState(true) 

  useEffect(() => {
    fetch("https://6a02e8e70d92f63dd2547717.mockapi.io/strawbaekery/api/v1/DessertCoffee")
      .then(res => res.json())
      .then(data => {
        setDessert(data)
        setLoading(false) 
      })
      .catch(() => setLoading(false)) 
  }, []);
  
  return (
    <div className={`flex flex-col items-center justify-center space-y-4 py-12 mt-25 ${marcellus.className}`}>
      
      <div className="relative">
        <div className="absolute inset-0 bg-pink-200 blur-2xl opacity-40 rounded-full"></div>
        <div className="relative bg-white border border-pink-100 p-5 rounded-full shadow-sm">
           <span className="text-4xl">🍰</span>
        </div>
      </div>

      <div className="text-center">
        <h1 className="text-5xl font-bold text-[#8C1007] tracking-widest uppercase">
          Dessert
        </h1>
        
        <div className="flex items-center justify-center gap-3 mt-2">
          <div className="h-[1px] w-12 bg-[#8C1007]/30"></div>
          <div className="w-2 h-2 rounded-full bg-[#8C1007] rotate-45"></div>
          <div className="h-[1px] w-12 bg-[#8C1007]/30"></div>
        </div>
        
        <p className="text-gray-400 text-sm mt-4 tracking-[0.2em] uppercase font-medium">
          Premium Selection
        </p>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 lg:px-20">
        {loading ? (
          <div className="text-center mt-20 animate-pulse text-[#8C1007]">Preparing your treats...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
            {dessert.map((item) => (
              <div key={item.id} className="bg-white rounded-[1rem] p-6 hover:shadow-md flex flex-col items-start transition-all">
                
                <div className="overflow-hidden rounded-3xl w-full h-64 mb-4">
                  <Image 
                    src={item.avatar || "https://via.placeholder.com/300"} 
                    alt={item.name || "Dessert"} 
                    width={300} 
                    height={300}
                    loading='lazy'
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h2 className="text-xl text-[#8C1007] min-h-[3rem] flex items-center">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-500 mt-2 line-clamp-3">
                  {item.Description}
                </p>

                <p className="text-[#8C1007] font-bold mt-4 text-lg">
                  {item.Price} <span className="text-xs font-normal">EGP</span>
                </p>

                <div className="h-1 w-16 bg-[#5E0006] mt-6 rounded-full opacity-30"></div>

                <Link href={`/dessert/${item.id}`} className="mt-4 text-xs uppercase tracking-widest text-[#8C1007] font-bold hover:text-pink-400 transition-colors">
                  View Details 
                </Link>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}