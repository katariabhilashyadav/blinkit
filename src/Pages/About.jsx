import React from 'react'
export default function About() {
  return (
    <section className="py-16 px-5">
      <div className="max-w-[1200px] mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          About Us
        </h1>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Welcome to Our Store
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              We are an online shopping platform that provides a wide
              range of quality products at affordable prices.
            </p>

            <p className="text-gray-600 leading-7">
              Our goal is to make online shopping simple, fast, and
              convenient. We focus on providing quality products,
              easy navigation, and a great shopping experience.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Why Choose Us?
            </h2>

            <div className="space-y-4 text-gray-700">
              <p>✓ Quality Products</p>
              <p>✓ Affordable Prices</p>
              <p>✓ Fast Delivery</p>
              <p>✓ Easy Shopping</p>
              <p>✓ Customer Support</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}