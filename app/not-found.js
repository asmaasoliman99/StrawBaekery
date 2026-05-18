import React from 'react'
import Link from 'next/link'

import { url } from 'node:inspector'

const NotFound  = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white p-6"
      style ={{
        backgroundImage:`url('/cc.jpg')`,
        backgroundColor:'#fdc1c1',
      }} >

        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="z-10 text-center flex flex-col items-center">
          <span className="text-4xl md:text-9xl font-mono text-[#8C1007] mb-4 opacity-80 ">
            404
          </span>
          <p className="text-xl md:text-2xl font-light text-gray-200 mb-12 max-w-2xl mx-auto">
          The page you’re looking for is missing, but a fresh brew is waiting, Stay a while and try our dessert and coffee.
        </p>

        <Link 
          href="/" 
          className="group flex items-center gap-2 text-white text-xl font-medium hover:text-[#8C1007]transition-colors duration-300 border border-[#8C1007] hover:bg-[#8C1007] rounded-2xl py-2 px-4"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            &larr;
          </span> 
          Back to home
        </Link>

        </div>
    </div>

  )
}

export default NotFound ;