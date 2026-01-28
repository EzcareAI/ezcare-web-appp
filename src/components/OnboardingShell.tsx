import ProgressBar from "@/components/ProgressBar";

type Props = {
  title?: string; // Make optional since we won't show it
  progress: number;
  canGoBack?: boolean;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  children: React.ReactNode;
};

export default function OnboardingShell({
  title,
  progress,
  canGoBack = true,
  onBack,
  onNext,
  nextLabel = "Continue",
  nextDisabled = false,
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-teal-50 to-green-100">
      {/* Full Screen Container */}
      <div className="min-h-screen flex flex-col">
        {/* Progress Bar at Top - NO PERCENTAGE */}
        <div className="w-full px-6 pt-6 pb-4">
          <div className="max-w-md mx-auto">
            <ProgressBar value={progress} />
          </div>
        </div>

        {/* Content Area - Full Screen */}
        <div className="flex-1 flex flex-col">
          {children}
        </div>

        {/* Bottom Buttons - Enhanced Contrast */}
        <div className="w-full px-6 pb-6">
          <div className="max-w-md mx-auto flex items-center gap-3">
            <button
              className="h-14 flex-1 rounded-xl border-3 border-white bg-white/90 text-text-primary font-bold text-lg disabled:opacity-40 hover:bg-white hover:shadow-lg transition-all shadow-md"
              onClick={onBack}
              disabled={!canGoBack}
              type="button"
            >
              Back
            </button>

            <button
              className="h-14 flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold text-lg disabled:opacity-40 hover:shadow-xl hover:scale-105 transition-all shadow-lg"
              onClick={onNext}
              disabled={nextDisabled}
              type="button"
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}