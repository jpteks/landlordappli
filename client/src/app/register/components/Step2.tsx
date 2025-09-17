"use client";

import { useState } from "react";
import { HiEye, HiEyeOff } from "react-icons/hi";

export default function Step2({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [role, setRole] = useState("");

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
            Step 2 of 3 - Join the RentCam community
          </p>

          {/* Password */}
          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500"
            >
              {showPassword ? <HiEyeOff /> : <HiEye />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="mb-6 relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter your password"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-3 text-gray-500"
            >
              {showConfirm ? <HiEyeOff /> : <HiEye />}
            </button>
          </div>

          {/* Role selection */}
          <div className="mb-6">
            <p className="mb-3 text-sm font-medium">I am a:</p>
            <div className="space-y-3">
              <label
                className={`flex items-center border rounded-lg px-4 py-3 cursor-pointer ${
                  role === "tenant" ? "border-blue-600" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="tenant"
                  checked={role === "tenant"}
                  onChange={(e) => setRole(e.target.value)}
                  className="mr-3"
                />
                <span>
                  <span className="font-medium">Tenant</span>
                  <p className="text-xs text-gray-500">
                    Looking for a place to rent
                  </p>
                </span>
              </label>

              <label
                className={`flex items-center border rounded-lg px-4 py-3 cursor-pointer ${
                  role === "landlord" ? "border-blue-600" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="landlord"
                  checked={role === "landlord"}
                  onChange={(e) => setRole(e.target.value)}
                  className="mr-3"
                />
                <span>
                  <span className="font-medium">Landlord</span>
                  <p className="text-xs text-gray-500">
                    Have properties to rent out
                  </p>
                </span>
              </label>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="text-sm text-gray-500 hover:underline"
            >
              ← Back
            </button>
            <button
              onClick={onNext}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Next Step
            </button>
          </div>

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
