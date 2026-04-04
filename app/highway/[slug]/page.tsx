import Link from 'next/link';
import { highways } from '../../../lib/highways';
import { incidents } from '../../../lib/incidents';

interface HighwayParams {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return highways.map((highway) => ({ slug: highway.slug }));
}

export default function HighwayPage({ params }: HighwayParams) {
  const highway = highways.find((item) => item.slug === params.slug);
  if (!highway) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
          <h1 className="text-3xl font-semibold">Highway not found</h1>
          <p className="mt-4 text-slate-400">Check the highway slug and try again.</p>
          <Link href="/" className="mt-8 inline-flex rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Return home
          </Link>
        </div>
      </main>
    );
  }

  const highwayIncidents = incidents.filter((incident) => incident.highway === highway.name);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">{highway.name}</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Highway status overview</h1>
              <p className="mt-4 max-w-3xl text-slate-300">{highway.description}</p>
            </div>
            <Link href="/" className="inline-flex rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm text-slate-100 transition hover:border-slate-500">
              Back to map
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Current incidents</p>
              <p className="mt-3 text-3xl font-semibold text-white">{highwayIncidents.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Road quality</p>
              <p className="mt-3 text-3xl font-semibold text-white">{highway.qualityRating}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Average travel time</p>
              <p className="mt-3 text-3xl font-semibold text-white">{highway.averageTravelTime}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/20">
            <h2 className="text-xl font-semibold text-white">Current incidents</h2>
            {highwayIncidents.length === 0 ? (
              <p className="text-slate-400">No active incidents reported on this highway.</p>
            ) : (
              <div className="space-y-4">
                {highwayIncidents.map((incident) => (
                  <div key={incident.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-amber-300">{incident.type}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{incident.section}</h3>
                    <p className="mt-2 text-slate-400">{incident.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-xl font-semibold text-white">Highway summary</h2>
            <p className="mt-4 text-slate-300">Featured section: {highway.featuredSection}</p>
            <dl className="mt-6 space-y-4 text-sm text-slate-300">
              <div>
                <dt className="font-semibold text-slate-200">Closure history</dt>
                <dd className="mt-2">{highway.closureHistory}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-200">Key highlights</dt>
                <dd className="mt-2 space-y-2">
                  {highway.highlights.map((highlight) => (
                    <p key={highlight}>• {highlight}</p>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </section>
      </div>
    </main>
  );
}
