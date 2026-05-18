import React from 'react';
export const dynamic = 'force-static';

export default function AboutPage() {
  const data = { message: "Welcome to our strawberry-scented journey!" };

  return (
    <main className="min-h-screen bg-white">
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        
        <section className="text-left mb-16">
          <span className="text-[#8C1007] text-xs uppercase tracking-[0.5em] font-bold block mb-6 animate-fade-in">
            Our Story
          </span>
          
          <p className="text-sm text-gray-400 italic mb-4">{data.message}</p>
          
          <h1 className="text-4xl md:text-6xl font-light text-gray-900 font-Marcellus mb-12 leading-tight">
            Baking Memories <br/> 
            <span className="italic text-[#8C1007]">Since 2026</span>
          </h1>

          <div className="text-gray-500 text-lg leading-relaxed font-light mx-auto space-y-4">
            <p>
              At <span className="text-gray-800 font-medium">StrawBaekery</span>, we believe that the best moments in life are shared over a cup of specialty coffee and a piece of handcrafted dessert.
            </p>
            <p>
              Born in the heart of <span className="text-gray-800">Faiyum</span>, our bakery started as a small dream to combine local ingredients—like our famous Egyptian strawberries—with world-class baking techniques.
            </p>
          </div>
        </section>

        <section className="mt-8">
          <div className="p-14 md:p-10 bg-pink-50/30 rounded-[40px] border border-pink-100/50 text-center transform hover:scale-[1.01] transition-all duration-500">
            <p className="text-2xl md:text-3xl font-Marcellus italic text-gray-700 leading-relaxed max-w-xl mx-auto">
              Its not just a bakery; its a strawberry-scented home where every crumb tells a story.
            </p>
            <div className="w-12 h-[1px] bg-[#8C1007]/30 mx-auto mt-8"></div>
          </div>
        </section>

      </div>
    </main>
  );
}