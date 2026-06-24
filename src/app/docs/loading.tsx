export default function DocsLoading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <div className="h-4 w-32 rounded-full bg-cyan-300/30" />
          <div className="mt-5 h-10 max-w-lg rounded-2xl bg-white/10" />
          <div className="mt-4 h-5 max-w-2xl rounded-full bg-white/10" />
        </div>
        <div className="h-24 rounded-3xl border border-white/10 bg-white/5 md:w-44" />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="min-h-56 rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="h-4 w-24 rounded-full bg-cyan-300/20" />
              <div className="h-6 w-20 rounded-full bg-white/10" />
            </div>
            <div className="mt-6 h-8 rounded-xl bg-white/10" />
            <div className="mt-5 h-4 rounded-full bg-white/10" />
            <div className="mt-3 h-4 w-4/5 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
    </main>
  );
}
