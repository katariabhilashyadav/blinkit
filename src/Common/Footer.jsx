import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative z-10 clear-both bg-gray-100 mt-12">

      <div className="max-w-[1320px] mx-auto px-5 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          
          <div>
            <Link to="/">
            <div className="w-[180px] mb-4">
              <img
                src="/images/blinkit.png"
                alt="Blinkit"
                className="w-full h-auto object-contain"
              />
            </div>
              
            </Link>

            <p className="text-gray-600 text-sm leading-6">
              Blinkit delivers groceries and daily essentials
              to your doorstep quickly and conveniently.
            </p>
          </div>

       
          <div>
            <h2 className="text-lg font-bold mb-4">
              Useful Links
            </h2>

           <ul className="space-y-3 text-gray-600">
  <li>
    <Link to="/about" className="hover:text-blue-600">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/contact" className="hover:text-blue-600">
      Contact Us
    </Link>
  </li>
</ul>
          </div>

          {/* Customer Support */}
          <div>
            <h2 className="text-lg font-bold mb-4">
              Customer Support
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li>Help Center</li>
              <li>Terms & Conditions</li>
              <li>Refund Policy</li>
              <li>FAQs</li>
            </ul>
          </div>

        </div>

        <div className="border-t mt-10 pt-5 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-sm text-gray-500">
            © 2026 Blinkit. All rights reserved.
          </p>

          <div className="flex gap-5 text-gray-600">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>Twitter</span>
          </div>

        </div>

      </div>
    </footer>
  )
}