import Link from "next/link";
import { Camera, Home, Search } from "lucide-react";

export const metadata = {
  title: "Offline",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-[#fffcf8] px-6 py-10 text-stone-900">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl flex-col justify-center">
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
          <Camera aria-hidden="true" className="h-7 w-7" />
        </div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-orange-600">
          ShotcutCrew
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          You are offline
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg">
          Reconnect to continue booking crews, browsing verified creators, or
          managing production details.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-400"
          >
            <Search aria-hidden="true" className="h-4 w-4" />
            Search
          </Link>
        </div>
      </section>
    </main>
  );
}
