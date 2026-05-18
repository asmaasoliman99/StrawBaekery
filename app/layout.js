import { Geist, Geist_Mono } from "next/font/google";
import { Marcellus } from "next/font/google";
import "./globals.css";
import Navbar from '../Components/navbar/navbar';
import Footer from '../Components/footer/footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
});


export const metadata = {
  title: "StrawBaekrey 🍓",
  description: "Freshly Baked Joy in Every Bite",
  icons: {
    icon: "/cupcake.png",
    shortcut: "/cupcake.png",
    apple: "/cupcake.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        
        <Footer />
        </body>

        
    </html>
  );
}
