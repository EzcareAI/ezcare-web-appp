"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function BirthdateScreen() {
  const { updateData } = useOnboarding();
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  // Extend years from 1920 to current year (104 years range)
  const years = Array.from({ length: currentYear - 1920 + 1 }, (_, i) => currentYear - i);

  const handleDateChange = (type: string, value: string) => {
    let month = selectedMonth;
    let day = selectedDay;
    let year = selectedYear;

    if (type === 'month') {
      month = value;
      setSelectedMonth(value);
    } else if (type === 'day') {
      day = value;
      setSelectedDay(value);
    } else if (type === 'year') {
      year = value;
      setSelectedYear(value);
    }

    if (month && day && year) {
      const monthIndex = months.indexOf(month) + 1;
      const birthdate = `${year}-${monthIndex.toString().padStart(2, '0')}-${day.padStart(2, '0')}`;
      updateData({ birthdate });
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          When were you born?
        </h1>
        <p className="text-xl text-text-secondary">
          We use your age to personalize recommendations.
        </p>
      </div>

      {/* Date Selectors */}
      <div className="w-full max-w-2xl grid grid-cols-3 gap-8 mb-8">
        {/* Month Selector */}
        <div>
          <label className="block text-lg font-semibold text-text-primary mb-4 text-center">Month</label>
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto bg-white/90 rounded-2xl p-4 shadow-lg">
            {months.map((month) => (
              <button
                key={month}
                onClick={() => handleDateChange('month', month)}
                className={`p-3 text-base rounded-xl border-2 transition-all font-medium ${
                  selectedMonth === month
                    ? 'border-primary-500 bg-primary-100 text-primary-700 shadow-md'
                    : 'border-white bg-white hover:border-primary-300 hover:shadow-sm'
                }`}
              >
                {month}
              </button>
            ))}
          </div>
        </div>

        {/* Day Selector */}
        <div>
          <label className="block text-lg font-semibold text-text-primary mb-4 text-center">Day</label>
          <div className="grid grid-cols-4 gap-1 max-h-64 overflow-y-auto bg-white/90 rounded-2xl p-4 shadow-lg">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => handleDateChange('day', day.toString())}
                className={`p-2 text-base rounded-lg border-2 transition-all font-medium ${
                  selectedDay === day.toString()
                    ? 'border-primary-500 bg-primary-100 text-primary-700 shadow-md'
                    : 'border-white bg-white hover:border-primary-300 hover:shadow-sm'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Year Selector */}
        <div>
          <label className="block text-lg font-semibold text-text-primary mb-4 text-center">Year</label>
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto bg-white/90 rounded-2xl p-4 shadow-lg">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => handleDateChange('year', year.toString())}
                className={`p-2 text-sm rounded-lg border-2 transition-all font-medium ${
                  selectedYear === year.toString()
                    ? 'border-primary-500 bg-primary-100 text-primary-700 shadow-md'
                    : 'border-white bg-white hover:border-primary-300 hover:shadow-sm'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Date Display */}
      {(selectedMonth || selectedDay || selectedYear) && (
        <div className="text-center mb-8">
          <div className="text-2xl font-bold text-text-primary bg-white/90 px-6 py-3 rounded-2xl shadow-lg">
            {selectedMonth} {selectedDay}, {selectedYear}
          </div>
        </div>
      )}
    </div>
  );
}