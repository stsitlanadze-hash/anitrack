export default function Loading() {
  return (
    <section className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 text-center space-y-3">
      <div className="w-8 h-8 mx-auto rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
      <p className="text-slate-200 font-medium">Loading AniTrack...</p>
      <p className="text-slate-400 text-xs">Fetching your watchlist data</p>
    </section>
  );
}