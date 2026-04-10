"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname()
  const showNavbar = ["/", "/generate"].includes(pathname)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {showNavbar && 
     <nav className='fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 
     w-[94vw] md:w-[88vw] 
     backdrop-blur-xl bg-white text-black 
     rounded-full px-6 py-4 flex justify-between items-center 
     shadow-[0_10px_40px_rgba(0,0,0,0.08)] 
     border border-white/40 transition-all duration-300'>

        <div className="flex justify-between items-center w-full lg:w-auto">
            
            <div className="logo flex items-center">
              <Link href="/">
                <img 
                  loading="eager"
                  src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
                  alt="logo"
                  className="h-6 md:h-7 px-2 md:px-4 cursor-pointer"
                />
              </Link>
            </div>

           <button
  onClick={() => setIsOpen(!isOpen)}
  className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center"
>
  <span
    className={`absolute h-0.5 w-6 bg-black transition-all duration-300 ${
      isOpen ? "rotate-45" : "-translate-y-2"
    }`}
  />
  <span
    className={`absolute h-0.5 w-6 bg-black transition-all duration-300 ${
      isOpen ? "opacity-0" : ""
    }`}
  />
  <span
    className={`absolute h-0.5 w-6 bg-black transition-all duration-300 ${
      isOpen ? "-rotate-45" : "translate-y-2"
    }`}
  />
</button>
          </div>

         
          <div className="hidden lg:flex gap-10 items-center">
            <ul className='flex gap-8 font-medium text-[15px]'>
              <Link href="/"><li className="hover:text-gray-600 transition duration-200">Products</li></Link>
              <Link href="/"><li className="hover:text-gray-600 transition duration-200">Templates</li></Link>
              <Link href="/"><li className="hover:text-gray-600 transition duration-200">Marketplace</li></Link>
              <Link href="/"><li className="hover:text-gray-600 transition duration-200">Learn</li></Link>
              <Link href="/"><li className="hover:text-gray-600 transition duration-200">Pricing</li></Link>
            </ul>

            <div className='flex gap-4'>
              <button className='bg-gray-100 hover:bg-gray-200 px-5 py-2 rounded-lg transition duration-200'>
                Login
              </button>
              <button className='bg-black hover:bg-gray-800 px-6 py-2 rounded-full text-white font-semibold transition duration-200 shadow-md'>
                Sign up free
              </button>
            </div>
          </div>

       
         {isOpen && (
  <div className="absolute top-full left-0 mt-4 w-full 
  bg-white/90 backdrop-blur-xl 
  rounded-3xl shadow-2xl 
  p-6 flex flex-col gap-6 lg:hidden 
  border border-white/40 transition-all duration-300">
    <ul className='flex flex-col gap-5 font-medium'>
      <Link href="/"><li className="hover:text-gray-600 transition duration-200">Products</li></Link>
      <Link href="/"><li className="hover:text-gray-600 transition duration-200">Templates</li></Link>
      <Link href="/"><li className="hover:text-gray-600 transition duration-200">Marketplace</li></Link>
      <Link href="/"><li className="hover:text-gray-600 transition duration-200">Learn</li></Link>
      <Link href="/"><li className="hover:text-gray-600 transition duration-200">Pricing</li></Link>
    </ul>

    <div className='flex flex-col gap-3'>
      <button className='bg-[#00000057] py-3 rounded-lg hover:bg-gray-200 transition'>
        Login
      </button>
      <button className='bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition shadow-md'>
        Sign up free
      </button>
    </div>
  </div>
)}
        </nav>
      }
    </>
  )
}

export default Navbar