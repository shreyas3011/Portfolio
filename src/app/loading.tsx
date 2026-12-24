export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8" aria-label="Loading page">
      <div className="animate-pulse">
        <div className="h-3 w-28 rounded bg-rule" />
        <div className="mt-5 h-10 w-3/4 max-w-xl rounded bg-rule" />
        <div className="mt-4 h-4 w-full max-w-2xl rounded bg-rule" />
        <div className="mt-2 h-4 w-2/3 max-w-xl rounded bg-rule" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-48 rounded-2xl border border-rule bg-surface" />
          ))}
        </div>
      </div>
    </div>
  );
}
