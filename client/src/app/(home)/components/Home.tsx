"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Home,
  Heart,
  MessageSquare,
  Settings,
  LogOut,
  CreditCard,
  FileText,
  Bell,
  Search,
  Filter,
  CircleCheck,
  MapPin,
} from "lucide-react";

export default function HomePage() {
  const [search, setSearch] = useState("");

  const properties = [
    {
      id: 1,
      title: "Appartement moderne 2 chambres",
      price: "130 000 XAF",
      location: "Bonanjo, Douala",
      tags: ["WiFi", "Climatisation", "Parking", "+2 Autres"],
      image: "/house1.jpg",
    },
    {
      id: 2,
      title: "Studio meublé",
      price: "100 000 XAF",
      location: "Bastos, Yaoundé",
      tags: ["Cuisine équipée", "Parking", "4 ustensiles", "+1 Autre"],
      image: "/house2.jpg",
    },
    {
      id: 3,
      title: "Villa 3 chambres avec jardin",
      price: "300 000 XAF",
      location: "Omnisport, Yaoundé",
      tags: ["Jardin", "Garage", "3 chambres", "+3 Autres"],
      image: "/house3.jpg",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-600">RentCam</h1>
          <nav className="mt-8 space-y-4">
            <Link
              href="/home"
              className="flex items-center gap-3 text-blue-600 font-medium"
            >
              <Home size={18} /> Home
            </Link>
            <Link
              href="/contracts"
              className="flex items-center gap-3 text-gray-600"
            >
              <FileText size={18} /> Contracts
            </Link>
            <Link
              href="/payments"
              className="flex items-center gap-3 text-gray-600"
            >
              <CreditCard size={18} /> Payments
            </Link>
            <Link
              href="/favorites"
              className="flex items-center gap-3 text-gray-600"
            >
              <Heart size={18} /> Favorites
            </Link>
            <Link
              href="/messages"
              className="flex items-center gap-3 text-gray-600"
            >
              <MessageSquare size={18} /> Messages
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-3 text-gray-600"
            >
              <Settings size={18} /> Settings
            </Link>
          </nav>
        </div>
        <Link
          href="/logout"
          className="flex items-center gap-3 text-gray-600 mt-8"
        >
          <LogOut size={18} /> Logout
        </Link>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-600">Home</h2>
            <p className="text-gray-700">Find your next home easily</p>
          </div>

          <div className="flex items-center gap-5">
            {/* Email */}

            

            {/* User */}
            <div>
              <img
                src="https://i.pravatar.cc/40"
                alt="user"
                className="w-10 h-10 rounded-full border"
              />
            </div>
            <div className="items-center gap-2">
              
              <span className="text-sm text-gray-700">John Doe</span>
              <span className="text-sm text-gray-700 hidden sm:block">
                johndoe@email.com
              </span>
            </div>
            {/* Notifications */}
            <button className="relative text-gray-600 hover:text-blue-600">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Banner with background image */}
        <div
  className="relative rounded-2xl text-white p-30 mb-8 overflow-hidden pr-10 flex flex-col justify-center items-center"
  style={{
    backgroundImage: "url('a.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0"></div>
  <div className="relative z-10">
    <h2 className="text-5xl font-bold">
      Trouvez votre logement idéal au Cameroun
    </h2>
    <p className="mt-2 text-2xl">
      Découvrez des milliers de propriétés vérifiées dans toutes les villes du Cameroun
    </p>

    {/* Search bar with icon */}
    <div className="flex mt-6 bg-white rounded-full p-2 shadow-md w-full max-w-xl items-center">
      {/* Search Icon */}
      <Search size={20} className="text-gray-500 ml-3" />

      {/* Input */}
      <input
        type="text"
        placeholder="Rechercher par ville, quartier..."
        className="flex-1 px-4 py-2 text-gray-700 outline-none"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Buttons */}
      <button className="px-5 py-2 bg-blue-600 flex rounded-xl mr-2 items-center gap-2">
        <Filter size={20} className="text-white " />
        Filtrer
      </button>
      <button className="px-5 py-2 bg-blue-600 text-white rounded-xl">
        Rechercher
      </button>
    </div>
  </div>
</div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <img
                src={property.image}
                alt={property.title}
                className="h-60 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-700">{property.title}</h3>
                <div className="flex items-center mt-2 justify-between">
                <p className="text-sm text-gray-700 flex"><MapPin size={20} className="text-blue-600 " />{property.location}</p>
                <p className="text-blue-600 font-bold">{property.price}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-2">
                  {property.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <button
                    onClick={() =>
                      alert(`Viewing details for ${property.title}`)
                    }
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() =>
                      alert(`Contacting landlord for ${property.title}`)
                    }
                    className="bg-white text-blue-600 border-2 px-3 py-1 rounded-md hover:bg-blue-700"
                  >
                    Contacter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
