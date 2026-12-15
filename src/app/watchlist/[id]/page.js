import Link from "next/link";
import { notFound } from "next/navigation";

const API_URL = "https://6b21308d8adfc6ddf4fc82e6.mockapi.io/anime";

async function getAnimeById(id) {
  const res = await fetch(`${API_URL}/${id}`, { cache: "no-store" });
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error("Failed to fetch anime details");
  }
  return res.json();
}

export default async function AnimeDetailPage({ params }) {
  const { id } = await params;
  const anime = await getAnimeById(id);

  if (!anime) {
    notFound();
  }

  return (
    <section className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/watchlist"
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          ← Back to Watchlist
        </Link>

        <Link
          href={`/manage?edit=${anime.id}`}
          className="px-4 py-2 rounded-lg bg-slate-950/75 backdrop-blur-md text-slate-100 text-sm font-medium border border-slate-700/70 hover:bg-slate-900/90 transition-colors"
        >
          Edit Entry
        </Link>
      </div>

      <article className="p-6 sm:p-8 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              {anime.title}
            </h1>
            <div className="flex flex-wrap gap-2 text-xs">
              {anime.genre && (
                <span className="px-3 py-1 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60">
                  {anime.genre}
                </span>
              )}
              {anime.status && (
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  {anime.status}
                </span>
              )}
            </div>
          </div>

          {anime.rating && (
            <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-sm font-bold">
              ★ {anime.rating} / 10
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
              Episodes
            </p>
            <p className="text-white font-semibold">
              {anime.episodes || "Not specified"}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
              Entry ID
            </p>
            <p className="text-white font-semibold">#{anime.id}</p>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-white">Notes &amp; Review</h2>
          <p className="text-slate-300 leading-relaxed whitespace-pre-line">
            {anime.review || "No review added yet for this series."}
          </p>
        </div>
      </article>
    </section>
  );
}