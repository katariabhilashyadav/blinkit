import React, { useState } from 'react'
import { Link } from "react-router-dom";

export default function Login() {

  let [showPassword, setShowPassword] = useState(false)

  let [email, setEmail] = useState("")
  let [password, setPassword] = useState("")

  let [errors, setErrors] = useState({})
 


  function handleSubmit(e) {
  e.preventDefault();

  let newErrors = {};

  // Email validation
  if (email === "") {
    newErrors.email = "Email is required";
  } else if (!email.includes("@")) {
    newErrors.email = "Enter a valid email";
  }

  // Password validation
  if (password === "") {
    newErrors.password = "Password is required";
  } else if (password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    alert("Login successful");
    
  }
}
  return (
    <section className="bg-gray-100 flex items-center justify-center px-5">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

        <div className="flex justify-center mb-6">
          <img
            src="/images/blinkit.png"
            alt="Blinkit"
            className="w-[180px] h-auto object-contain"
          />
        </div>

        <h1 className="text-2xl font-bold text-center">
          Login
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-6">
          Login to continue shopping
        </p>

        <form onSubmit={handleSubmit}>

        
          <div className="mb-4">

            <label className="block font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="mb-5">

            <label className="block font-medium mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-16 outline-none focus:border-green-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-green-600 font-medium"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
          >
            Login
          </button>

        </form>

       
        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/Register"className="text-green-600 font-semibold cursor-pointer">
            Register
          </Link>
        </p>

      </div>

    </section>
  )
}