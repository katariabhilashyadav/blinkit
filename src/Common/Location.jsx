import React from 'react'
import { Link } from 'react-router-dom'

export default function Location() {
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-5 ">

      <div className="bg-white w-full max-w-lg rounded-2xl p-8 shadow-md">

        <h1 className="text-2xl font-bold mb-2">
          Choose your location
        </h1>

        <p className="text-gray-500 mb-6">
          Select your location to see products available near you.
        </p>

        {/* Location Input */}
        <div className="flex items-center border border-gray-300 rounded-lg px-4 h-12">
          <span className="text-xl mr-3">📍</span>

          <input
            type="text"
            placeholder="Search for your area"
            className="w-full outline-none"
          />
        </div>

        {/* Current Location */}
        <button className="w-full mt-4 border border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50">
          <a href="https://www.google.com/maps">📍 Use current location</a>
        </button>

        {/* Popular Locations */}
        <div className="mt-8">

          <h2 className="font-bold text-lg mb-4">
            Popular locations
          </h2>

          <div className="space-y-3">

            <div className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <p className="font-semibold">Hyderabad</p>
              <p className="text-sm text-gray-500">
                Telangana
              </p>
            </div>

            <div className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <p className="font-semibold">Bengaluru</p>
              <p className="text-sm text-gray-500">
                Karnataka
              </p>
            </div>

            <div className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <p className="font-semibold">Mumbai</p>
              <p className="text-sm text-gray-500">
                Maharashtra
              </p>
            </div>

          </div>

        </div>

        <Link
          to="/"
          className="block text-center mt-6 text-green-600 font-semibold"
        >
          Continue to Home
        </Link>

      </div>

    </section>
  )
}