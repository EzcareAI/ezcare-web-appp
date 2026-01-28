export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-6 py-10">
        <header className="mb-10">
          <div className="text-sm uppercase tracking-[0.14em] text-black/50">EZCare AI</div>
          <h1 className="mt-2 text-2xl font-semibold text-black">Account access</h1>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
