import Link from "next/link";

export default function HomePage() {
  return (
    <section className="py-12 md:py-20 flex flex-col items-center text-center space-y-6">
      <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 backdrop-blur-sm">
        Personal Anime Tracker
      </span>

      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl drop-shadow">
        Track every series you watch, rate, and review.
      </h1>

      <p className="text-slate-200 text-lg max-w-xl drop-shadow-sm">
        Keep your anime watchlist organized in one place. Browse your saved
        titles, filter by status, or add new entries anytime.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Link
          href="/watchlist"
          className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors shadow-lg"
        >
          View Watchlist
        </Link>
        <Link
          href="/manage"
          className="px-6 py-3 rounded-lg bg-slate-950/75 backdrop-blur-md text-slate-100 font-semibold border border-slate-700/70 hover:bg-slate-900/90 transition-colors"
        >
          Manage Entries
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 w-full text-left">
        <article className="p-5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60">
          <h2 className="font-semibold text-white mb-1">Live Watchlist</h2>
          <p className="text-sm text-slate-300">
            View all your tracked shows with genre tags, ratings, and watch status.
          </p>
        </article>

        <article className="p-5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60">
          <h2 className="font-semibold text-white mb-1">Full CRUD Control</h2>
          <p className="text-sm text-slate-300">
            Add new anime, update ratings or status, and remove entries seamlessly.
          </p>
        </article>

        <article className="p-5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60">
          <h2 className="font-semibold text-white mb-1">Detailed Reviews</h2>
          <p className="text-sm text-slate-300">
            Click any anime to open its dedicated detail page and read your full notes.
          </p>
        </article>
      </div>
    </section>
  );
}