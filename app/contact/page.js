import React from 'react'
import { Marcellus } from 'next/font/google';

const marcellus = Marcellus({ 
  subsets: ['latin'], 
  weight: '400' 
});

//SSG
export const cache = 'force-static';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-pink-50/30 py-16 px-4 mt-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl font-bold text-gray-800 mb-4 ${marcellus.className}`}>Contact Us ✨</h1>
          <p className="text-gray-600">We’d love to hear from you and fulfill your sweet cravings!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-8 shadow-sm shadow-pink-100 overflow-hidden">
          
          {/* Part 1: Contact Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#8C1007] mb-6">Send us a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input type="text" className="w-full p-3 rounded-xl border border-pink-100 focus:ring-1 focus:ring-[#8C1007] focus:outline-none transition" placeholder="Enter your name..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="w-full p-3 rounded-xl border border-pink-100 focus:ring-1 focus:ring-[#8C1007] focus:outline-none transition" placeholder="example@mail.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                <textarea rows="4" className="w-full p-3 rounded-xl border border-pink-100 focus:ring-1 focus:ring-[#8C1007] focus:outline-none transition" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-[#8C1007] text-white font-bold py-3 rounded-xl hover:bg-red-800 transition shadow-lg shadow-red-100">
                Send Message
              </button>
            </form>
          </div>

          <div 
            className="rounded-3xl p-8 flex flex-col justify-center space-y-8 relative overflow-hidden bg-cover bg-center min-h-[400px]"
            style={{ backgroundImage: ` url('/cake.jpg')` }}
          >
          </div>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-15">
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className={`text-xl text-[#8C1007] mb-2 font-medium ${marcellus.className}`}>Our Location</h3>
            <p className="text-gray-600 opacity-90 leading-relaxed">Egypt, Faiyum City<br/>Main Bakery Street</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className={`text-xl text-[#8C1007] mb-2 font-medium ${marcellus.className}`}>Opening Hours</h3>
            <p className="text-gray-600 opacity-90 leading-relaxed">Daily: 10:00 AM - 10:00 PM<br/>Weekends: 10:00 AM - 12:00 AM</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className={`text-xl text-[#8C1007] mb-2 font-medium ${marcellus.className}`}>Call Us</h3>
            <p className="text-[#8C1007] font-bold text-xl mt-1">+20 123 456 789</p>
            <p className="text-gray-500 text-sm mt-1 font-sans">Available 24/7 for orders</p>
          </div>

        </div>


      </div>
    </div>
  )
}