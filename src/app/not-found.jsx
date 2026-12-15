import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto p-6 sm:p-8 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 text-center space-y-4">
      <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-white">
        Page Not Found
      </h1>
      <p className="text-slate-300 text-sm">
        The anime entry or route you are looking for does not exist.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          href="/watchlist"
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-colors"
        >
          Go to Watchlist
        </Link>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          Home
        </Link>
      </div>
    </section>
  );
}