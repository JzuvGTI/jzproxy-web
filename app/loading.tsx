export default function Loading() {
  return (
    <div className="min-h-dvh bg-[var(--bg-page)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="h-20 rounded-[1.5rem] border border-zinc-200/50 bg-zinc-200/40 dark:border-zinc-800/50 dark:bg-zinc-900/40" />
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="h-[28rem] rounded-[1.5rem] border border-zinc-200/50 bg-zinc-200/40 dark:border-zinc-800/50 dark:bg-zinc-900/40" />
          <div className="h-[28rem] rounded-[1.5rem] border border-zinc-200/50 bg-zinc-200/40 dark:border-zinc-800/50 dark:bg-zinc-900/40" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-48 rounded-[1.5rem] border border-zinc-200/50 bg-zinc-200/40 dark:border-zinc-800/50 dark:bg-zinc-900/40"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
