import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {

  const [showCart, setShowCart] = useState(false);

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const removeFromCart = (index) => {

    const updatedCart = cart.filter((_, i) => i !== index);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  return (
    <header className="w-full bg-white border-b border-gray-300  relative">

      <div className="max-w-[1320px] mx-auto h-20  flex items-center gap-3">

       
        <Link to="/">
      <div className="w-[150px] h-[80px] flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          <span className="text-yellow-400">BLinK</span>
          <span className="text-green-500">iT</span>
        </h1>
      </div>
    </Link>

        
        <Link
          to="/location"
          className="w-[200px] flex flex-col px-5"
        >
          <h3 className="font-bold text-sm">
            Delivery in 10 minutes
          </h3>

          <p className="text-sm text-gray-500">
            Hyderabad, Telangana
          </p>
        </Link>

       
        <div className="flex-1 gap-5" >
          <input
            type="text"
            placeholder='Search '
            className="w-full h-12 bg-gray-100 rounded-xl px-5 outline-none"
          />
        </div>
         <Link
          to="/about"
          className="text-gray-700 font-medium px-5"
        >
          About Us
        </Link>

      
        <Link
          to="/login"
          className="text-gray-700 font-medium px-5"
        >
          Login
        </Link>
        <Link
          to="/contact"
          className="text-gray-700 font-medium px-5"
        >
          Contact
        </Link>


       
        <button
          onClick={() => setShowCart(!showCart)}
          className="bg-green-600 text-white px-5 py-3 rounded-lg font-semibold"
        >
          🛒 My Cart
        </button>

      </div>

      
      {showCart && (
        <div className="absolute right-5 top-20 w-[400px] bg-white shadow-xl border rounded-xl z-50 p-5">

          <h2 className="text-xl font-bold mb-4">
            My Cart
          </h2>

          {cart.length === 0 ? (

            <div className="text-center py-8">
              <p className="text-gray-500">
                Your cart is empty
              </p>
            </div>

          ) : (

            <div className="space-y-4 max-h-[400px] overflow-y-auto">

              {cart.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-4 border-b pb-4 relative"
                >

                 
                  <div className="w-16 h-16 bg-gray-100 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                 
                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {item.quantity}
                    </p>

                    <p className="font-bold mt-1">
                      ₹{item.price}
                    </p>
                  </div>

                 
                  <button
                    onClick={() => removeFromCart(index)}
                    className="absolute right-0 top-0 text-red-500 text-xl font-bold"
                  >
                    ×
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>
      )}

    </header>
  );
}