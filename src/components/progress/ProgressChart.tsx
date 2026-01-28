"use client";

import { WeeklyMetrics } from "@/lib/data/analytics";

interface Props {
  data: WeeklyMetrics[];
  currentWeek: WeeklyMetrics;
}

export default function ProgressChart({ data, currentWeek }: Props) {
  const allWeeks = [...data, currentWeek];
  const maxScore = Math.max(...allWeeks.map(w => w.healing_score));
  const minScore = Math.min(...allWeeks.map(w => w.healing_score));
  
  const chartHeight = 160;
  const chartWidth = 400;
  const padding = 30;
  
  const getY = (score: number) => {
    const range = Math.max(maxScore - minScore, 2); 
    const normalizedScore = (score - minScore) / range;
    return chartHeight - (normalizedScore * (chartHeight - padding * 2)) - padding;
  };
  
  const getX = (index: number) => {
    return (index / (allWeeks.length - 1)) * (chartWidth - padding * 2) + padding;
  };
  
  const pathData = allWeeks
    .map((week, index) => {
      const x = getX(index);
      const y = getY(week.healing_score);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
  
  const areaData = `${pathData} L ${getX(allWeeks.length - 1)} ${chartHeight - padding} L ${getX(0)} ${chartHeight - padding} Z`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Healing Score Trend</h3>
          <p className="text-sm text-slate-600">Your progress over the last {allWeeks.length} weeks</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{currentWeek.healing_score}</div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">Current</div>
        </div>
      </div>
      
      <div className="relative">
        <svg
          width={chartWidth}
          height={chartHeight}
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-auto"
        >
          {/* Grid lines */}
          {[2, 4, 6, 8, 10].map(score => (
            <g key={score}>
              <line
                x1={padding}
                y1={getY(score)}
                x2={chartWidth - padding}
                y2={getY(score)}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <text
                x={padding - 8}
                y={getY(score) + 4}
                fontSize="12"
                fill="#64748b"
                textAnchor="end"
              >
                {score}
              </text>
            </g>
          ))}
          
          {/* Area fill */}
          <path
            d={areaData}
            fill="url(#gradient)"
            opacity="0.2"
          />
          
          {/* Main line */}
          <path
            d={pathData}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data points */}
          {allWeeks.map((week, index) => (
            <g key={index}>
              <circle
                cx={getX(index)}
                cy={getY(week.healing_score)}
                r="5"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
                className="drop-shadow-sm"
              />
              
              {/* Hover area */}
              <circle
                cx={getX(index)}
                cy={getY(week.healing_score)}
                r="12"
                fill="transparent"
                className="hover:fill-blue-100 cursor-pointer transition-colors"
              >
                <title>
                  Week of {new Date(week.week_start).toLocaleDateString()}: {week.healing_score}/10
                  {'\n'}Check-ins: {week.check_ins_completed}/{week.total_possible_check_ins}
                  {'\n'}Adherence: {week.adherence_percentage}%
                </title>
              </circle>
            </g>
          ))}
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Week labels */}
        <div className="flex justify-between mt-3 text-xs text-slate-500">
          {allWeeks.map((week, index) => {
            if (index % 2 === 0 || index === allWeeks.length - 1) {
              return (
                <div key={index} className="text-center">
                  {new Date(week.week_start).toLocaleDateString([], { 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
              );
            }
            return <div key={index}></div>;
          })}
        </div>
      </div>
      
      {/* Score change indicator */}
      <div className="mt-4 flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <span className="text-sm font-medium text-slate-900">Weekly Change</span>
        <div className="flex items-center gap-2">
          {data.length > 0 && (
            <>
              <span className={`text-sm font-semibold ${
                currentWeek.healing_score > data[data.length - 1].healing_score 
                  ? 'text-green-600' 
                  : currentWeek.healing_score < data[data.length - 1].healing_score 
                  ? 'text-red-600' 
                  : 'text-slate-600'
              }`}>
                {currentWeek.healing_score > data[data.length - 1].healing_score ? '↗️' : 
                 currentWeek.healing_score < data[data.length - 1].healing_score ? '↘️' : '➡️'}
                {Math.abs(currentWeek.healing_score - data[data.length - 1].healing_score).toFixed(1)}
              </span>
              <span className="text-xs text-slate-500">points</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}