import Link from "next/link";

const API_URL = "https://6b21308d8adfc6ddf4fc82e6.mockapi.io/anime";

async function getAnimeList() {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch anime watchlist");
  }
  return res.json();
}

export default async function WatchlistPage() {
  const animeList = await getAnimeList();

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60">
        <div>
          <h1 className="text-3xl font-bold text-white">My Watchlist</h1>
          <p className="text-slate-300 text-sm">
            Showing {animeList.length} tracked{" "}
            {animeList.length === 1 ? "series" : "series"}
          </p>
        </div>

        <Link
          href="/manage"
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-colors self-start"
        >
          + Add / Edit Anime
        </Link>
      </div>

      {animeList.length === 0 ? (
        <div className="p-8 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60 text-center space-y-3">
          <p className="text-slate-200 font-medium">Your watchlist is empty.</p>
          <Link
            href="/manage"
            className="inline-block text-sm text-indigo-400 hover:underline"
          >
            Add your first anime →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {animeList.map((anime) => (
            <article
              key={anime.id}
              className="p-5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-slate-700/60 flex flex-col justify-between space-y-4 hover:border-indigo-500/50 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-semibold text-white leading-snug">
                    {anime.title}
                  </h2>
                  {anime.rating && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                      ★ {anime.rating}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  {anime.genre && (
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60">
                      {anime.genre}
                    </span>
                  )}
                  {anime.status && (
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                      {anime.status}
                    </span>
                  )}
                </div>

                {anime.review && (
                  <p className="text-sm text-slate-300 line-clamp-2 pt-1">
                    {anime.review}
                  </p>
                )}
              </div>

              <Link
                href={`/watchlist/${anime.id}`}
                className="text-sm font-medium text-indigo-400 hover:text-indigo-300 pt-2 inline-block"
              >
                View Details →
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}