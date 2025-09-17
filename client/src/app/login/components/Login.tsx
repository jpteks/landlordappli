"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function Login() {
  const [accountType, setAccountType] = useState("tenant");

  return (
    <div className="flex h-screen">
      {/* Left side - Image and Welcome text */}
      <div className="hidden md:flex w-1/2 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/lawhome.png')" }}>
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-12 text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome to RentCam</h1>
          <p className="mb-4">Find your perfect home or list your property with ease across Cameroon</p>
          <ul className="space-y-2">
            <li>✔ Verified properties and landlords</li>
            <li>✔ Secure digital contracts</li>
            <li>✔ Easy mobile payments</li>
          </ul>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <div className="max-w-md w-full">
          <h2 className="text-2xl font-semibold text-center mb-6">Welcome Back</h2>

          {/* Social login buttons */}
          <div className="flex gap-4 mb-6">
            <button className="flex-1 flex items-center justify-center border rounded-lg py-2 hover:bg-gray-100">
              <FcGoogle className="mr-2 text-xl" /> Sign in with Google
            </button>
            <button className="flex-1 flex items-center justify-center border rounded-lg py-2 hover:bg-gray-100">
              <FaFacebook className="mr-2 text-blue-600 text-xl" /> Sign in with Facebook
            </button>
          </div>

          <div className="flex items-center mb-4">
            <div className="flex-1 border-t" />
            <span className="px-2 text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t" />
          </div>

          {/* Account Type Switch */}
          <div className="flex gap-6 mb-6 justify-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="accountType"
                value="tenant"
                checked={accountType === "tenant"}
                onChange={() => setAccountType("tenant")}
              />
              Tenant
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="accountType"
                value="landlord"
                checked={accountType === "landlord"}
                onChange={() => setAccountType("landlord")}
              />
              Landlord
            </label>
          </div>

          {/* Email & Password Form */}
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex justify-end text-sm text-blue-600">
              <a href="#">Forgot password?</a>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              {accountType === "tenant" ? "Sign in as Tenant" : "Sign in as Landlord"}
            </button>
          </form>

          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <a href="#" className="text-blue-600">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}
