import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-6 text-center">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">404 / Page not found</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">This data point is missing.</h1>
        <p className="mt-4 text-sm text-ink-secondary">The page may have moved or the URL may be incorrect.</p>
        <Link href="/" className="mt-7 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover">
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}
