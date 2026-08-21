import React from 'react'
import Products from './Products'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <>
    
    <section className="py-5">
      <div className="max-w-[1320px] mx-auto px-5">

        

       <Link to="/products">
        <div className="w-full">
          <img
            src="/images/Frame-1437256605-2-2.webp"
            alt="Banner"
            className="w-full h-auto rounded-xl block"
          />
        </div>
       </Link>

      </div>
      <div className="">
        <div className='max-w-[1320px] mx-auto grid grid-cols-3 gap-3'>
            <div>
            </div>
        </div>
         
          
        </div>
        <div className="py-4 px-3">
          <Link to="/products" className="max-w-[1320px] mx-auto grid grid-cols-3 gap-3">
            <img src="/images/pharmacy-WEB.avif" alt="" />
        
            <img src="/images/baby_crystal_WEB-1.avif" alt="" />
            <img src="/images/pet_crystal_WEB-1.avif" alt="" />

          </Link>
        </div>
      
    </section>
    
   <Products></Products>
    </>
  )
}