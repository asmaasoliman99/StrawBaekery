import React from 'react'

const page = () => {
  return (
  <div className="text-center py-16 mt-20">
      <h2 className="text-3xl md:text-4xl font-light text-[#8C1007] tracking-[0.25em] uppercase font-Marcellus">
        All Reviews
      </h2>
      
      <div className="flex justify-center items-center gap-1 mt-3">
        {[...Array(3)].map((_, i) => (
          <span key={i} className="text-[#8C1007] text-[10px] opacity-40">★</span>
        ))}
      </div>

      <p className="text-gray-400 text-[11px] mt-4 tracking-[0.3em] uppercase">
        What our sweet community says
      </p>
</div>
  )
}

export default page