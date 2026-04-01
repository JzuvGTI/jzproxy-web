export default function Loading() {
  return (
    <div className="min-h-dvh bg-[#060b10] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="h-20 animate-pulse rounded-[1.7rem] border border-white/8 bg-white/[0.03]" />
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="h-[32rem] animate-pulse rounded-[2rem] border border-white/8 bg-white/[0.03]" />
          <div className="h-[32rem] animate-pulse rounded-[2rem] border border-white/8 bg-white/[0.03]" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-[1.7rem] border border-white/8 bg-white/[0.03]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
