"use client";

import { useState } from "react";

interface Props {
  initialHeight?: number;
  initialWeight?: number;
}

export default function BMICard({ initialHeight = 170, initialWeight = 70 }: Props) {
  const [height, setHeight] = useState(initialHeight);
  const [weight, setWeight] = useState(initialWeight);
  const [showCalculator, setShowCalculator] = useState(false);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  };

  const bmi = calculateBMI();

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-600", bg: "bg-blue-100" };
    if (bmi < 25) return { label: "Normal", color: "text-green-600", bg: "bg-green-100" };
    if (bmi < 30) return { label: "Overweight", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { label: "Obese", color: "text-red-600", bg: "bg-red-100" };
  };

  const category = getBMICategory(bmi);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Body Mass Index</h3>
          <p className="text-sm text-slate-600">Track your BMI progress</p>
        </div>
        <button
          onClick={() => setShowCalculator(!showCalculator)}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          {showCalculator ? "Hide" : "Update"}
        </button>
      </div>

      {showCalculator && (
        <div className="mb-4 p-4 bg-slate-50 rounded-xl space-y-3">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <div className="text-4xl font-bold text-slate-900">{bmi.toFixed(1)}</div>
          <div className={`inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full ${category.bg}`}>
            <span className={`text-sm font-semibold ${category.color}`}>{category.label}</span>
          </div>
        </div>
        <div className="text-right text-sm text-slate-600">
          <div>{height} cm</div>
          <div>{weight} kg</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200">
        <div className="flex justify-between text-xs text-slate-500 mb-2">
          <span>Underweight</span>
          <span>Normal</span>
          <span>Overweight</span>
          <span>Obese</span>
        </div>
        <div className="relative h-2 bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full">
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-900 rounded-full border-2 border-white shadow-lg"
            style={{
              left: `${Math.min(Math.max((bmi / 40) * 100, 0), 100)}%`,
              transform: 'translate(-50%, -50%)'
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>40</span>
        </div>
      </div>
    </div>
  );
}
