"use client";

import Image from "next/image";
import { FileDown, Eye } from "lucide-react";

export default function Contracts() {
  const contracts = [
    {
      id: 1,
      title: "Modern 2BR Apartment",
      location: "Bastos, Yaoundé",
      landlord: "Marie Nguema",
      rent: "180,000 CFA/month",
      period: "January 1, 2025 – December 31, 2026",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      image: "/property1.jpg",
    },
    {
      id: 2,
      title: "Studio Near University",
      location: "Ngoa-Ekelle, Yaoundé",
      landlord: "Jean Kamdem",
      rent: "80,000 CFA/month",
      period: "September 1, 2024 – August 31, 2025",
      status: "Expiring Soon",
      statusColor: "bg-orange-100 text-orange-700",
      image: "/property2.jpg",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-1">My Contracts</h1>
      <p className="text-gray-600 mb-6">
        View and manage your rental contracts
      </p>

      {/* Tabs (Active / History) */}
      <div className="flex border-b mb-6">
        <button className="px-6 py-2 font-medium text-blue-600 border-b-2 border-blue-600">
          Active (2)
        </button>
        <button className="px-6 py-2 font-medium text-gray-500 hover:text-blue-600">
          History
        </button>
      </div>

      {/* Contracts List */}
      <div className="space-y-4">
        {contracts.map((contract) => (
          <div
            key={contract.id}
            className="bg-white rounded-lg shadow p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          >
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-28 rounded overflow-hidden">
                <Image
                  src={contract.image}
                  alt={contract.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-semibold">{contract.title}</h2>
                <p className="text-gray-600 text-sm">{contract.location}</p>
                <p className="text-sm text-gray-500">
                  Landlord: {contract.landlord}
                </p>
                <p className="text-blue-600 font-semibold">
                  {contract.rent}
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex flex-col md:items-end gap-2 w-full md:w-auto">
              <p className="text-sm text-gray-600">
                Contract Period: <br />
                <span className="font-medium">{contract.period}</span>
              </p>

              {/* Status Badge */}
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium self-start md:self-end ${contract.statusColor}`}
              >
                {contract.status}
              </span>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex items-center gap-1 border rounded px-3 py-1 text-sm hover:bg-gray-50">
                  <Eye className="w-4 h-4" /> View Contract
                </button>
                <button className="flex items-center gap-1 border rounded px-3 py-1 text-sm hover:bg-gray-50">
                  <FileDown className="w-4 h-4" /> Download PDF
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
