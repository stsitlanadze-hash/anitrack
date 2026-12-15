import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
      <nav className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-indigo-400">
          AniTrack
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium text-slate-300">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/watchlist" className="hover:text-white transition-colors">
              Watchlist
            </Link>
          </li>
          <li>
            <Link
              href="/manage"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              + Manage Anime
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}