import Link from 'next/link';
import Image from 'next/image';
import { Marcellus } from 'next/font/google';

const marcellus = Marcellus({ 
  subsets: ['latin'], 
  weight: '400' 
});

//ISR
async function getHeroData() {
  const res = await fetch("https://6a02e8e70d92f63dd2547717.mockapi.io/strawbaekery/api/v1/DessertCoffee/1", {
    next: { 
      revalidate: 5
    }
  });

  return res.json();
}

export default async function HeroSection() {
  const heroData = await getHeroData();

  const displayTitle = heroData?.name || "Freshly Baked Joy";
  const displayImage = heroData?.avatar || "/straw.jpg";
  const displayPrice = heroData?.Price || "Special";

  return (
    <div className="bg-white overflow-hidden">
      <div className="relative isolate px-6 pt-10 lg:px-8">
        

        <div aria-hidden="true" className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div 
            style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} 
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#8C1007] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          ></div>
        </div>

        <div className="mx-auto max-w-2xl py-24 sm:py-32 lg:py-40">

          <div className="mb-16 flex justify-center animate-in fade-in zoom-in duration-1000">
            <Link href="/dessert" className="block w-full max-w-6xl group overflow-hidden rounded-[2.5rem] shadow-xl shadow-pink-100/50 border border-pink-50 hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[16/9] overflow-hidden">
                  <Image 
                    src={displayImage} 
                    alt="Summer Strawberry Collection"
                    width={800} 
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    priority={true}
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-all duration-300"></div>
                
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="text-pink-300 text-[10px] uppercase tracking-[0.4em] font-bold block mb-1">
                    New Arrival | {displayPrice} EGP
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-medium text-white ${marcellus.className}`}>
                      {displayTitle}
                    </h3>
                    <span className="text-white transform group-hover:translate-x-2 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
              <div className="bg-white py-3 text-center border-t border-pink-50">
                <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Crafted with Egyptian Hearts</p>
              </div>
            </Link>
          </div>
          

          <div className="text-center">
            <h1 className={`text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl ${marcellus.className}`}>
              Freshly Baked Joy <br/> <span className="text-[#8C1007] italic font-light">in Every Bite</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-gray-600 max-w-xl mx-auto font-light">
              At <span className="text-[#8C1007] font-semibold">StrawBaekrey</span>, we blend the finest Egyptian strawberries with artisanal baking secrets to create desserts that tell a story.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dessert"
                className="rounded-xl bg-[#8C1007] px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-red-900 hover:-translate-y-1 transition-all duration-300"
              >
                Order Now
              </Link>
              <Link href="/about" className="text-sm font-semibold leading-6 text-gray-900 hover:text-[#8C1007] transition-colors">
                Our Story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>


        <div aria-hidden="true" className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
          <div 
            style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} 
            className="relative left-[calc(50%+3rem)] aspect-[1955/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#8C1007] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          ></div>
        </div>
      </div>
    </div>
  );
}