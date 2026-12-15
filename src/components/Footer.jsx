import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/75 backdrop-blur-md text-slate-400 text-sm mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {currentYear} AniTrack. All rights reserved.</p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/watchlist" className="hover:text-white transition-colors">
            Watchlist
          </Link>
          <Link href="/manage" className="hover:text-white transition-colors">
            Manage Anime
          </Link>
        </nav>

        <p className="text-slate-400">Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}