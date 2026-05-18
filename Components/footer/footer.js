import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#8C1007] text-white pt-20 pb-10 mt-20">
       {/* rounded-t-[50px] md:rounded-t-[100px] */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-bold tracking-wider">StrawBaekery</h2>
          <p className="text-pink-100/80 leading-relaxed">
            Crafting sweetness since 2026. We take pride in using the finest ingredients to bake your favorite desserts and brew the perfect coffee.
          </p>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-[#280905] transition">Home</Link></li>
            <li><Link href="/coffee" className="hover:text-[#280905] transition">Coffee Menu</Link></li>
            <li><Link href="/dessert" className="hover:text-[#280905] transition">Desserts</Link></li>
            <li><Link href="/about" className="hover:text-[#280905] transition">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-[#280905] transition">Contact Us</Link></li>
          </ul>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
          <p className="text-pink-100/80 mb-4">Stay updated with our latest sweet creations!</p>
          <div className="flex gap-4">
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition">FB</span>
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition">IG</span>
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition">TW</span>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-pink-100/60">
        <p>© 2026 StrawBaekrey. Made with ❤️ in Faiyum.</p>
      </div>
    </footer>
  );
}