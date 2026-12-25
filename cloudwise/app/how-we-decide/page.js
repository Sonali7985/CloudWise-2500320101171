import Link from "next/link";

export default function HowWeDecidePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-sky-400">How We Decide</h1>
            <p className="text-sm text-zinc-400">
              Simple logic behind model selection and cost estimates
            </p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="text-zinc-300 hover:text-white">
              Advisor
            </Link>
            <Link href="/compare" className="text-zinc-300 hover:text-white">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-sky-400 font-medium"
            >
              How We Decide
            </Link>
            <Link href="/health" className="text-zinc-400 hover:text-white">
              /health
            </Link>
          </nav>
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-sky-400">
              1. Service Model (IaaS vs PaaS vs SaaS)
            </h2>
            <ul className="space-y-2 text-sm text-zinc-300 list-disc list-inside">
              <li>
                <strong>IaaS:</strong> Picked when you need OS-level access and
                custom VM setup.
              </li>
              <li>
                <strong>PaaS:</strong> Picked when you do not need OS control —
                easier scaling and less maintenance.
              </li>
              <li>
                <strong>SaaS:</strong> Shown as a per-user monthly price for
                quick comparison.
              </li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-sky-400">
              2. Deployment Model
            </h2>
            <ul className="space-y-2 text-sm text-zinc-300 list-disc list-inside">
              <li>
                <strong>Public Cloud:</strong> Default choice when data can live
                outside campus — lowest startup cost.
              </li>
              <li>
                <strong>On-Premise:</strong> Picked when{" "}
                <em>Data must stay on campus</em> is checked.
              </li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-sky-400">
              3. Monthly Cost Calculation
            </h2>
            <ul className="space-y-2 text-sm text-zinc-300 list-disc list-inside">
              <li>
                <strong>On-Demand IaaS:</strong> Hourly compute + storage + data
                out.
              </li>
              <li>
                <strong>Reserved IaaS:</strong> Lower compute rate for steady
                traffic.
              </li>
              <li>
                <strong>PaaS, SaaS &amp; On-Premise:</strong> Estimated from
                your users, storage, egress, and VM size.
              </li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-sky-400">
              4. 24-Hour Elasticity Chart
            </h2>
            <ul className="space-y-2 text-sm text-zinc-300 list-disc list-inside">
              <li>
                <strong>Needed Instances:</strong> Capacity required for each
                hour&apos;s traffic.
              </li>
              <li>
                <strong>Running Instances:</strong> Auto-scaled count during
                peak and off-peak hours.
              </li>
              <li>
                <strong>Fixed Peak:</strong> Keeping max servers on all day —
                the difference gives waste saved %.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-zinc-300">
            Test a new scenario or check saved comparisons:
          </p>
          <div className="flex gap-3 text-sm">
            <Link
              href="/"
              className="px-4 py-2 rounded bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold"
            >
              Open Advisor
            </Link>
            <Link
              href="/compare"
              className="px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-medium"
            >
              Compare Scenarios
            </Link>
          </div>
        </section>

        <footer className="text-center text-xs text-zinc-500 border-t border-zinc-800 pt-4">
          Sonali Singh · CSE35 · 2500320101171
        </footer>
      </div>
    </main>
  );
}
