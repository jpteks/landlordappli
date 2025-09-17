"use client";

import { MapPin, Home, ThermometerSun, Droplet, Car, Battery } from "lucide-react";
import Image from "next/image";

export default function PropertyView() {
  return (
    <div className="p-6 space-y-8">
      {/* Back Button */}
      <button className="text-blue-600 hover:underline text-sm">&larr; Retour</button>

      {/* Property Header */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="relative h-64 w-full rounded-lg overflow-hidden">
          <Image
            src="/property1.jpg"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>

        <div className="mt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-bold">Appartement moderne 2 chambres à Douala</h1>
            <p className="text-gray-600 flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4" /> Akwa, Douala
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">180,000 CFA/month</p>
            <p className="text-gray-500 text-sm">40 m² (2 ch)</p>
          </div>
        </div>
      </div>

      {/* Description + Owner + Contract */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Description */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">Description</h2>
            <p className="text-gray-600 text-sm">
              Magnifique appartement moderne de 2 chambres dans le quartier Akwa de Douala.
              Très spacieux, très propre et idéal pour une famille ou des professionnels.
            </p>
          </div>

          {/* Equipments */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">Équipements</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-gray-700">
              <span className="flex items-center gap-2"><Home className="w-4 h-4" /> Internet inclus</span>
              <span className="flex items-center gap-2"><ThermometerSun className="w-4 h-4" /> Climatisation</span>
              <span className="flex items-center gap-2"><Droplet className="w-4 h-4" /> Eau 24/7</span>
              <span className="flex items-center gap-2"><Car className="w-4 h-4" /> Parking inclus</span>
              <span className="flex items-center gap-2"><Battery className="w-4 h-4" /> Générateur</span>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">Location</h2>
            <div className="w-full h-60 rounded-lg overflow-hidden">
              <Image src="/map.png" alt="Map" width={600} height={300} className="object-cover w-full h-full" />
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Owner Info */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-3">Propriétaire</h3>
            <div className="flex items-center gap-3">
              <Image
                src="/owner.jpg"
                alt="Owner"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-gray-500">john.doe@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contract Summary */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-3">Contract Summary</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Montant: <span className="font-semibold">180,000 CFA/month</span></li>
              <li>Durée: <span className="font-semibold">12 mois</span></li>
              <li>Caution: <span className="font-semibold">3 mois</span></li>
              <li>Status: <span className="text-green-600 font-semibold">Actif</span></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Similar Properties */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold mb-3">Similar Properties</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between border rounded p-3">
            <div className="flex items-center gap-3">
              <Image src="/property2.jpg" alt="Property" width={70} height={70} className="rounded-md" />
              <div>
                <p className="font-medium">2BR Apartment</p>
                <p className="text-blue-600 text-sm font-semibold">250,000 CFA/month</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">40 m²</p>
          </div>
          <div className="flex items-center justify-between border rounded p-3">
            <div className="flex items-center gap-3">
              <Image src="/property3.jpg" alt="Property" width={70} height={70} className="rounded-md" />
              <div>
                <p className="font-medium">Studio Apartment</p>
                <p className="text-blue-600 text-sm font-semibold">150,000 CFA/month</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">25 m²</p>
          </div>
        </div>
      </div>
    </div>
  );
}
