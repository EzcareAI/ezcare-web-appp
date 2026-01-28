"use client";

import { useState } from "react";
import MorningCheckIn from "@/components/check-ins/MorningCheckIn";
import EveningCheckIn from "@/components/check-ins/EveningCheckIn";

export default function TestCheckInPage() {
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');
  
  // Mock user ID for testing
  const mockUserId = "test-user-123";

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-teal-50 to-green-100 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Test Check-in System
          </h1>
          <p className="text-slate-600">
            Test the check-in functionality without authentication
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('morning')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'morning'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Morning Check-in
          </button>
          <button
            onClick={() => setActiveTab('evening')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'evening'
                ? 'bg-purple-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Evening Check-in
          </button>
        </div>

        {/* Content */}
        {activeTab === 'morning' ? (
          <MorningCheckIn userId={mockUserId} />
        ) : (
          <EveningCheckIn userId={mockUserId} />
        )}
      </div>
    </div>
  );
}