"use client";

export default function ReportAccess() {
  const handleDownloadReport = () => {
    alert("Report download feature coming soon!");
  };

  const handleShareReport = () => {
    alert("Report sharing feature coming soon!");
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-200 p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl">
          📊
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-1">Progress Report</h3>
          <p className="text-sm text-slate-600 mb-4">
            Generate a comprehensive report of your healing journey with detailed analytics and insights.
          </p>
          
          <div className="flex gap-3">
            <button
              onClick={handleDownloadReport}
              className="flex-1 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-sm hover:shadow-lg transition-all"
            >
              📥 Download Report
            </button>
            <button
              onClick={handleShareReport}
              className="h-10 px-4 rounded-xl border-2 border-blue-500 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition-all"
            >
              📤 Share
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-blue-200">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-2xl font-bold text-slate-900">8</div>
            <div className="text-xs text-slate-600">Weeks Tracked</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">42</div>
            <div className="text-xs text-slate-600">Check-ins</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">85%</div>
            <div className="text-xs text-slate-600">Adherence</div>
          </div>
        </div>
      </div>
    </div>
  );
}
