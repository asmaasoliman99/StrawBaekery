"use client";

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Marcellus } from 'next/font/google';

const marcellus = Marcellus({ subsets: ['latin'], weight: '400' });

export default function MenuPage() {
  const [desserts, setDesserts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        setLoading(true);
        setError(null);
        
        const res = await axios.get('/api/dessert');
        
        console.log("Menu data:", res.data);

        if (Array.isArray(res.data)) {
          setDesserts(res.data);
        } else if (res.data && typeof res.data === 'object') {
          setDesserts([res.data]);
        } else {
          setDesserts([]);
        }

      } catch (err) {
        console.error("Error fetching desserts:", err);
        setError("Failed to fetch desserts. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  if (loading) return <div className="text-center pt-40 text-[#8C1007] font-light">Loading..🍓</div>;
  if (error) return <div className="text-center pt-40 text-red-500 font-light">{error}</div>;

  return (
    <main className="min-h-screen bg-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className={`text-4xl md:text-5xl text-center text-[#8C1007] mb-16 ${marcellus.className}`}>
          Our Strawberry Menu
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.isArray(desserts) && desserts.length > 0 ? (
            desserts.map((item) => (
              <div key={item.id || item.name} className="bg-white rounded-[2rem] overflow-hidden border border-pink-50 shadow-lg shadow-pink-100/30 group hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-pink-50/10">
                  <Image 
                    src={item.image || item.avatar || "/straw.jpg"} 
                    alt={item.name || "Strawberry Dessert"}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className={`text-xl font-medium text-gray-800 ${marcellus.className}`}>
                      {item.name || "Tasty Dessert"}
                    </h3>
                    <span className="text-[#8C1007] font-semibold">
                      {item.price || item.Price || 0} EGP
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    {item.description || "Made with fresh Egyptian strawberries."}
                  </p>
                  <button className="w-full mt-6 py-3 bg-[#8C1007] text-white rounded-xl text-sm font-semibold hover:bg-red-950 transition-colors">
                  Add to cart🍓
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center col-span-full text-gray-400 font-light">No desserts found</div>
          )}
        </div>
      </div>
    </main>
  );
}