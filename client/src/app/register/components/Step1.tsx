"use client";

import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function Step1({ onNext }: { onNext: () => void }) {
  return (
    <>
      {/* Left section with background */}
      <div
        className="w-1/2 bg-cover bg-center relative flex flex-col justify-center px-12 text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl font-bold mb-6">Join RentCam</h1>
          <p className="text-lg mb-6">
            Connect with thousands of tenants and landlords across Cameroon
          </p>
          <ul className="space-y-3">
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-white mr-3"></span>
              Verified properties and landlords
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-white mr-3"></span>
              Secure digital contracts
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-white mr-3"></span>
              Easy mobile payments
            </li>
          </ul>
        </div>
      </div>

      {/* Right section with form */}
      <div className="w-1/2 flex items-center justify-center bg-white px-12">
        <div className="max-w-md w-full">
          <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
          <p className="text-sm text-gray-500 mb-8">
            Step 1 of 3 - Join the RentCam community
          </p>

          {/* Social sign up */}
          <div className="flex space-x-3 mb-6">
            <button className="flex items-center justify-center border rounded-lg px-4 py-2 w-1/2 hover:bg-gray-50">
              <FcGoogle className="mr-2 text-lg" /> Sign up with Google
            </button>
            <button className="flex items-center justify-center border rounded-lg px-4 py-2 w-1/2 hover:bg-gray-50">
              <FaFacebook className="mr-2 text-blue-600 text-lg" /> Sign up with
              Facebook
            </button>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-3 text-gray-500 text-sm">or</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Full Name */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email or Phone tabs */}
          <div className="flex border rounded-lg overflow-hidden mb-4">
            <button className="flex-1 px-4 py-2 bg-gray-100 text-sm font-medium border-r">
              Email
            </button>
            <button className="flex-1 px-4 py-2 text-sm font-medium">
              Phone
            </button>
          </div>

          {/* Email Address */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Terms checkbox */}
          <div className="flex items-start text-sm mb-6">
            <input
              type="checkbox"
              id="terms"
              className="mr-2 mt-1"
            />
            <label htmlFor="terms">
              By signing up agree to all the{" "}
              <a href="#" className="text-blue-600 hover:underline">
                privacy policies
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 hover:underline">
                terms
              </a>
            </label>
          </div>

          {/* Next Step */}
          <button
            onClick={onNext}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Next Step
          </button>

          {/* Login link */}
          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
