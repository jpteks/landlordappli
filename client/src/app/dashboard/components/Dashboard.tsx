"use client";

import { CreditCard, Heart, Calendar, FileText, MessageSquare } from "lucide-react";
import Image from "next/image";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Bonjour, Utilisateur !</h1>
        <p className="text-gray-600">
          Gérez vos locations et trouvez votre prochain logement
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <FileText className="mx-auto text-blue-500" />
          <p className="text-2xl font-bold">2</p>
          <p className="text-gray-600 text-sm">Active Contracts</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <CreditCard className="mx-auto text-green-500" />
          <p className="text-2xl font-bold">1</p>
          <p className="text-gray-600 text-sm">Pending Payments</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <Heart className="mx-auto text-red-500" />
          <p className="text-2xl font-bold">12</p>
          <p className="text-gray-600 text-sm">Saved Properties</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <Calendar className="mx-auto text-purple-500" />
          <p className="text-2xl font-bold">0.4M</p>
          <p className="text-gray-600 text-sm">Total dépensé (CFA)</p>
        </div>
      </div>

      {/* Active Contracts */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">Active Contracts</h2>
          <button className="text-sm text-blue-500 hover:underline">View All</button>
        </div>

        <div className="space-y-4">
          {/* Contract 1 */}
          <div className="flex items-center justify-between border rounded-lg p-3">
            <div className="flex items-center gap-4">
              <Image
                src="/apartment1.jpg"
                alt="Apartment"
                width={70}
                height={70}
                className="rounded-md"
              />
              <div>
                <p className="font-medium">Modern 2BR Apartment</p>
                <p className="text-sm text-gray-600">Bastos, Yaoundé</p>
                <p className="text-blue-600 font-semibold">180,000 CFA/month</p>
              </div>
            </div>
            <div className="text-right">
              <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded">
                Active
              </span>
              <p className="text-xs text-gray-500 mt-1">Expires Nov 2025</p>
            </div>
          </div>

          {/* Contract 2 */}
          <div className="flex items-center justify-between border rounded-lg p-3">
            <div className="flex items-center gap-4">
              <Image
                src="/apartment2.jpg"
                alt="Studio"
                width={70}
                height={70}
                className="rounded-md"
              />
              <div>
                <p className="font-medium">Studio Near University</p>
                <p className="text-sm text-gray-600">Ngoa-Ekelle, Yaoundé</p>
                <p className="text-blue-600 font-semibold">50,000 CFA/month</p>
              </div>
            </div>
            <div className="text-right">
              <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded">
                Expired
              </span>
              <p className="text-xs text-gray-500 mt-1">March 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">Recent Activities</h2>
          <button className="text-sm text-blue-500 hover:underline">View All</button>
        </div>

        <div className="space-y-4">
          {/* Activity 1 */}
          <div className="flex items-center justify-between border rounded-lg p-3">
            <div className="flex items-center gap-3">
              <CreditCard className="text-green-500" />
              <div>
                <p className="font-medium">Paiement effectué</p>
                <p className="text-sm text-gray-600">
                  Loyer de mars – 180,000 CFA
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Aujourd&apos;hui</p>
          </div>

          {/* Activity 2 */}
          <div className="flex items-center justify-between border rounded-lg p-3">
            <div className="flex items-center gap-3">
              <MessageSquare className="text-purple-500" />
              <div>
                <p className="font-medium">Nouveau message</p>
                <p className="text-sm text-gray-600">De Jean Dupont</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Hier</p>
          </div>
        </div>
      </div>
    </div>
  );
}
