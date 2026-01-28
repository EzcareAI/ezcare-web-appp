"use client";

interface Props {
  insights: string[];
  currentScore: number;
  previousScore?: number;
}

export default function InsightsPanel({ insights, currentScore, previousScore }: Props) {
  const scoreChange = previousScore ? currentScore - previousScore : 0;
  
  const recommendations = [
    {
      condition: currentScore < 6,
      title: "Focus on Consistency",
      description: "Try to complete both morning and evening check-ins daily for better insights.",
      icon: "🎯"
    },
    {
      condition: currentScore >= 6 && currentScore < 8,
      title: "You're on the Right Track",
      description: "Keep building healthy habits. Small improvements compound over time.",
      icon: "📈"
    },
    {
      condition: currentScore >= 8,
      title: "Excellent Progress!",
      description: "You're doing great! Focus on maintaining these healthy patterns.",
      icon: "⭐"
    }
  ];

  const activeRecommendation = recommendations.find(r => r.condition);

  return (
    <div className="space-y-4">
      {/* Score Overview */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Your Progress</h3>
            <p className="text-sm text-slate-600">AI-powered insights based on your data</p>
          </div>
          <div className="text-4xl">🤖</div>
        </div>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{currentScore.toFixed(1)}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide">Current Score</div>
          </div>
          
          {previousScore && (
            <>
              <div className="text-2xl text-slate-400">→</div>
              <div className="text-center">
                <div className={`text-lg font-semibold ${
                  scoreChange > 0 ? 'text-green-600' : 
                  scoreChange < 0 ? 'text-red-600' : 'text-slate-600'
                }`}>
                  {scoreChange > 0 ? '+' : ''}{scoreChange.toFixed(1)}
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-wide">Change</div>
              </div>
            </>
          )}
        </div>

        {activeRecommendation && (
          <div className="p-4 bg-white/60 rounded-xl border border-white/40">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{activeRecommendation.icon}</span>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1">
                  {activeRecommendation.title}
                </h4>
                <p className="text-sm text-slate-600">
                  {activeRecommendation.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Insights */}
      {insights.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Personalized Insights</h3>
              <p className="text-sm text-slate-600">Based on your recent activity patterns</p>
            </div>
          </div>
          
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-white border border-slate-200">
                <p className="text-sm text-slate-700 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🚀</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
            <p className="text-sm text-slate-600">Take action to improve your score</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="/check-in/morning"
            className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group"
          >
            <span className="text-xl">🌅</span>
            <div>
              <div className="text-sm font-medium text-slate-900 group-hover:text-blue-900">
                Morning Check-in
              </div>
              <div className="text-xs text-slate-500">Start your day mindfully</div>
            </div>
          </a>
          
          <a
            href="/check-in/evening"
            className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 transition-colors group"
          >
            <span className="text-xl">🌙</span>
            <div>
              <div className="text-sm font-medium text-slate-900 group-hover:text-purple-900">
                Evening Reflection
              </div>
              <div className="text-xs text-slate-500">Reflect on your day</div>
            </div>
          </a>
          
          <a
            href="/meal-logs"
            className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors group"
          >
            <span className="text-xl">🍎</span>
            <div>
              <div className="text-sm font-medium text-slate-900 group-hover:text-green-900">
                Log Meals
              </div>
              <div className="text-xs text-slate-500">Track your nutrition</div>
            </div>
          </a>
          
          <a
            href="/chat"
            className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-colors group"
          >
            <span className="text-xl">💬</span>
            <div>
              <div className="text-sm font-medium text-slate-900 group-hover:text-orange-900">
                Chat with EZBuddy
              </div>
              <div className="text-xs text-slate-500">Get personalized advice</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}