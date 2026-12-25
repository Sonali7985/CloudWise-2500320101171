import Link from "next/link";

export default function HowWeDecidePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-slate-800 p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-indigo-700">
              How We Decide
            </h1>
            <p className="text-sm text-slate-500">
              Simple logic behind model selection and cost estimates
            </p>
          </div>
          <nav className="flex gap-5 text-sm">
            <Link href="/" className="text-slate-600 hover:text-indigo-700">
              Advisor
            </Link>
            <Link href="/compare" className="text-slate-600 hover:text-indigo-700">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-indigo-700 font-semibold"
            >
              How We Decide
            </Link>
            <Link href="/health" className="text-slate-500 hover:text-indigo-700">
              /health
            </Link>
          </nav>
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-indigo-700">
              1. Service Model (IaaS vs PaaS vs SaaS)
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>
                <strong className="text-slate-800">IaaS:</strong> Picked when
                you need OS-level access and custom VM setup.
              </li>
              <li>
                <strong className="text-slate-800">PaaS:</strong> Picked when
                you do not need OS control — easier scaling and less
                maintenance.
              </li>
              <li>
                <strong className="text-slate-800">SaaS:</strong> Shown as a
                per-user monthly price for quick comparison.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-indigo-700">
              2. Deployment Model
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>
                <strong className="text-slate-800">Public Cloud:</strong>{" "}
                Default choice when data can live outside campus — lowest
                startup cost.
              </li>
              <li>
                <strong className="text-slate-800">On-Premise:</strong> Picked
                when <em>Data must stay on campus</em> is checked.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-indigo-700">
              3. Monthly Cost Calculation
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>
                <strong className="text-slate-800">On-Demand IaaS:</strong>{" "}
                Hourly compute + storage + data out.
              </li>
              <li>
                <strong className="text-slate-800">Reserved IaaS:</strong> Lower
                compute rate for steady traffic.
              </li>
              <li>
                <strong className="text-slate-800">
                  PaaS, SaaS &amp; On-Premise:
                </strong>{" "}
                Estimated from your users, storage, egress, and VM size.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-indigo-700">
              4. 24-Hour Elasticity Chart
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>
                <strong className="text-slate-800">Needed Instances:</strong>{" "}
                Capacity required for each hour&apos;s traffic.
              </li>
              <li>
                <strong className="text-slate-800">Running Instances:</strong>{" "}
                Auto-scaled count during peak and off-peak hours.
              </li>
              <li>
                <strong className="text-slate-800">Fixed Peak:</strong> Keeping
                max servers on all day — the difference gives waste saved %.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Test a new scenario or check saved comparisons:
          </p>
          <div className="flex gap-3 text-sm">
            <Link
              href="/"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
            >
              Open Advisor
            </Link>
            <Link
              href="/compare"
              className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 border border-stone-300 font-medium transition"
            >
              Compare Scenarios
            </Link>
          </div>
        </section>

        <footer className="text-center text-xs text-slate-500 border-t border-stone-200 pt-4">
          Sonali Singh · CSE35 · 2500320101171
        </footer>
      </div>
    </main>
  );
}
