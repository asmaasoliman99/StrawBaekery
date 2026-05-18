"use client";

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation'; 
import { useState, useEffect } from 'react'; 
import { Marcellus } from 'next/font/google';

const marcellus = Marcellus({ 
  subsets: ['latin'], 
  weight: '400' 
});

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname(); 
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // ✅ تحقق من الـ login status من الـ server
    fetch('/api/auth/check')
      .then(res => res.json())
      .then(data => setIsLoggedIn(data.isLoggedIn))
      .catch(err => console.error('Error checking login status:', err))
      .finally(() => setIsLoading(false));
  }, [pathname]);

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      const response = await fetch('/api/auth/logout', { 
        method: 'POST'
      });

      if (response.ok) {
        setIsLoggedIn(false);
        router.push('/login');
      } else {
        console.error('Logout failed:', response.status);
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (isLoading) return null; // ✅ تجنب flashing

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-4 flex justify-between items-center z-50 border border-pink-100">
      
      <div className={`text-xl font-bold text-[#8C1007] ${marcellus.className}`}>
        <Link href="/" className="hover:text-[#8C1007] transition">StrawBaekery</Link>
      </div>
      
      <ul className="flex gap-6 text-gray-600 font-medium items-center">
        <li><Link href="/" className="hover:text-[#8C1007] transition">Home</Link></li>
        <li><Link href="/dessert" className="hover:text-[#8C1007] transition">Dessert</Link></li>
        <li><Link href="/about" className="hover:text-[#8C1007] transition">About</Link></li>
        <li><Link href="/contact" className="hover:text-[#8C1007] transition">Contact Us</Link></li>
        
        {!isLoggedIn ? (
          <>
            <li><Link href="/register" className="hover:text-[#8C1007] transition">Register</Link></li>
            <li><Link href="/login" className="hover:text-[#8C1007] transition">Login</Link></li>
          </>
        ) : (
          <li>
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="hover:text-[#8C1007] transition cursor-pointer disabled:opacity-50 font-medium text-gray-600"
            >
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </li>
        )}
      </ul>  
      
    </nav>
  );
}