type Props = {
  value: number;
};

export default function ProgressBar({ value }: Props) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);

  return (
    <div className="w-full">
      <div className="h-2 w-full rounded-full bg-black/10">
        <div
          className="h-2 rounded-full bg-black/70 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-black/60">{pct}%</div>
    </div>
  );
}