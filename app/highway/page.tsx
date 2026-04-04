import Link from 'next/link';
import { highways } from '../../lib/highways';

export default function HighwayIndexPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Highways</p>
            <h1 className="text-3xl font-semibold text-white">Major highway pages</h1>
            <p className="text-slate-400">Explore incident summaries, travel times, and current status for each major route.</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highways.map((highway) => (
              <Link
                key={highway.slug}
                href={`/highway/${highway.slug}`}
                className="rounded-3xl border border-slate-800 bg-slate-950 p-5 transition hover:border-amber-400/40 hover:bg-slate-900"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-amber-300">{highway.name}</p>
                <h2 className="mt-3 text-xl font-semibold text-white">{highway.featuredSection}</h2>
                <p className="mt-3 text-slate-400">{highway.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{highway.qualityRating}</span>
                  <span>{highway.averageTravelTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
