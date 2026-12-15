import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "AniTrack | Personal Anime Watchlist",
  description: "Track, rate, and review your favorite anime series.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col text-slate-100 antialiased bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.72), rgba(2, 6, 23, 0.85)), url('/anime-bg.jpg')`,
        }}
      >
        <Navbar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}