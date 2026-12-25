import Link from "next/link";

export default function HowWeDecidePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400">
              How We Decide
            </h1>
            <p className="text-sm text-slate-400">
              Methodology behind CloudWise model recommendations &amp; elasticity
            </p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="text-slate-300 hover:text-white">
              Advisor
            </Link>
            <Link href="/compare" className="text-slate-300 hover:text-white">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-emerald-300 font-medium"
            >
              How We Decide
            </Link>
            <Link href="/health" className="text-slate-400 hover:text-white">
              /health
            </Link>
          </nav>
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-400">
              1. Service Model Selection
            </h2>
            <p className="text-sm text-slate-300">
              CloudWise chooses between <strong>IaaS</strong>,{" "}
              <strong>PaaS</strong>, and <strong>SaaS</strong> based on
              control needs and estimated monthly cost:
            </p>
            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>IaaS:</strong> Chosen when{" "}
                <em>Need OS-level control</em> is checked, giving full access to
                the VM, OS, and networking stack.
              </li>
              <li>
                <strong>PaaS:</strong> Preferred when OS-level control is not
                required — balances managed scaling with lower maintenance
                overhead.
              </li>
              <li>
                <strong>SaaS:</strong> Compared as a per-user monthly license
                benchmark to show when turnkey software is cheaper than building
                and running infrastructure.
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-400">
              2. Deployment Model Selection
            </h2>
            <p className="text-sm text-slate-300">
              Compliance and data-residency requirements directly determine
              where workloads should run:
            </p>
            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>Public Cloud:</strong> Default when there is no campus
                residency restriction, offering the lowest entry cost and
                elastic scaling.
              </li>
              <li>
                <strong>On-Premise / Private:</strong> Selected when{" "}
                <em>Data must stay on campus</em> is enabled, keeping sensitive
                records inside local infrastructure.
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-400">
              3. Monthly Cost Comparison
            </h2>
            <p className="text-sm text-slate-300">
              Every scenario estimates total monthly spend across five options
              using your users, storage (GB), data egress (GB), and VM size:
            </p>
            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>On-Demand IaaS:</strong> Pay-as-you-go compute, storage,
                and outbound bandwidth.
              </li>
              <li>
                <strong>Reserved IaaS:</strong> Discounted committed compute
                pricing for steady baseline traffic.
              </li>
              <li>
                <strong>PaaS:</strong> Managed runtime and scaling fee bundled
                with storage and egress.
              </li>
              <li>
                <strong>SaaS &amp; On-Premise:</strong> Per-user subscription vs.
                amortized hardware, power, and maintenance costs.
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-emerald-400">
              4. 24-Hour Elasticity Simulation
            </h2>
            <p className="text-sm text-slate-300">
              Using the hourly RPS curve (e.g., College ERP daytime peak or Food
              Delivery lunch/dinner spikes), CloudWise compares:
            </p>
            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>Needed Instances:</strong> Minimum capacity required to
                serve each hour&apos;s traffic.
              </li>
              <li>
                <strong>Running Instances:</strong> Auto-scaled capacity that
                tracks demand across the day.
              </li>
              <li>
                <strong>Fixed Peak:</strong> Static provisioning sized for the
                busiest hour — the gap gives your{" "}
                <em>over-provision waste saved %</em>.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-300">
            Ready to test your own workload or review saved estimates?
          </p>
          <div className="flex gap-3 text-sm">
            <Link
              href="/"
              className="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold"
            >
              Open Advisor
            </Link>
            <Link
              href="/compare"
              className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white font-medium"
            >
              Compare Scenarios
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
