"use client";

import { useState } from "react";
import { Upload, UserCheck } from "lucide-react";

export default function Step3() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left image section */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center items-center justify-center text-white p-10"
        style={{ backgroundImage: "url('/images/house3.jpg')" }} // replace with your image
      >
        <div className="bg-black/50 p-6 rounded-xl max-w-md">
          <h1 className="text-4xl font-bold mb-4">Join RentCam</h1>
          <p className="mb-6">
            Connect with thousands of tenants and landlords across Cameroon
          </p>
          <ul className="space-y-2 text-sm">
            <li>✔ Verified properties and landlords</li>
            <li>✔ Secure digital contracts</li>
            <li>✔ Easy mobile payments</li>
          </ul>
        </div>
      </div>

      {/* Right form section */}
      <div className="flex-1 flex items-center justify-center p-10">
        <div className="w-full max-w-md">
          <h2 className="text-xl font-semibold">Create an account</h2>
          <p className="text-sm text-gray-500 mb-8">
            Step 3 of 3 – Join the RentCam community
          </p>

          {/* Verification */}
          <div className="flex items-center gap-3 mb-6">
            <UserCheck className="text-blue-600" size={28} />
            <div>
              <h3 className="font-medium">Get Verified</h3>
              <p className="text-sm text-gray-500">
                Upload your ID to get a verified badge and gain trust from other
                users
              </p>
            </div>
          </div>

          {/* File upload */}
          <label
            htmlFor="file-upload"
            className="block border-2 border-dashed border-blue-400 rounded-lg p-6 text-center cursor-pointer mb-6"
          >
            <Upload className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-gray-600 text-sm">
              {file ? (
                <span className="font-medium">{file.name}</span>
              ) : (
                <>
                  <span className="font-medium text-blue-600">
                    Click to upload
                  </span>{" "}
                  or drag and drop <br />
                  <span className="text-gray-400 text-xs">
                    National ID, Driver’s License, or Passport (Max: 5MB)
                  </span>
                </>
              )}
            </p>
            <input
              id="file-upload"
              type="file"
              accept=".png,.jpg,.jpeg,.pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          {/* Benefits */}
          <div className="bg-gray-50 border rounded-lg p-4 mb-6 text-sm">
            <h4 className="font-medium mb-2">Benefits of verification:</h4>
            <ul className="space-y-1 text-gray-600">
              <li>✔ Get a verified badge on your profile</li>
              <li>✔ Higher trust from other users</li>
              <li>✔ Priority in search results</li>
              <li>✔ Access to premium features</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center">
            <button className="text-sm text-gray-500 hover:underline">
              ← Back
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Next Step
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 font-medium hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
