export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="h-4 w-32 rounded-full bg-cyan-300/30" />
      <div className="mt-5 h-12 max-w-xl rounded-2xl bg-white/10" />
      <div className="mt-4 h-5 max-w-2xl rounded-full bg-white/10" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="min-h-48 rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <div className="h-4 w-24 rounded-full bg-cyan-300/20" />
            <div className="mt-5 h-8 rounded-xl bg-white/10" />
            <div className="mt-4 h-4 rounded-full bg-white/10" />
            <div className="mt-3 h-4 w-3/4 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
    </main>
  );
}
