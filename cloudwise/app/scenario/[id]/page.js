"use client";

import { useEffect, useState, use, Suspense } from "react";
import Link from "next/link";

function ScenarioDetailContent({ params }) {
  const { id } = use(params);
  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScenario() {
      try {
        const res = await fetch(`/api/scenarios/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Scenario not found");
        setScenario(data.scenario);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (id) loadScenario();
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-emerald-400">Saved Scenario</h1>
            <p className="text-xs text-slate-400">ID: {id}</p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="text-slate-300 hover:text-white">
              Advisor
            </Link>
            <Link href="/compare" className="text-slate-300 hover:text-white">
              Compare
            </Link>
            <Link href="/how-we-decide" className="text-slate-300 hover:text-white">
              How We Decide
            </Link>
          </nav>
        </header>

        {loading && <p className="text-slate-400">Loading scenario...</p>}
        {error && (
          <div className="rounded-xl border border-red-800 bg-red-950/40 p-4 text-red-300">
            Error: {error}
          </div>
        )}

        {scenario && (
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-emerald-300">
              {scenario.name || scenario.input_json?.name || "Scenario"}
            </h2>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1">
                <p className="text-xs uppercase text-slate-400">Recommended</p>
                <p className="text-lg font-bold text-emerald-400">
                  {scenario.result_json?.recommendation?.serviceModel} /{" "}
                  {scenario.result_json?.recommendation?.deploymentModel}
                </p>
              </div>
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1">
                <p className="text-xs uppercase text-slate-400">Waste Saved</p>
                <p className="text-lg font-bold text-sky-400">
                  {scenario.result_json?.elasticity?.overProvisionWastePct ?? 0}%
                </p>
              </div>
            </div>

            {scenario.result_json?.breakdown && (
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1 text-sm">
                <p className="text-xs uppercase text-slate-400 mb-2">
                  Monthly Cost Breakdown
                </p>
                <p>
                  On-Demand IaaS: ₹
                  {Math.round(scenario.result_json.breakdown.onDemandIaas?.total || 0)}
                </p>
                <p>
                  Reserved IaaS: ₹
                  {Math.round(scenario.result_json.breakdown.reservedIaas?.total || 0)}
                </p>
                <p>
                  PaaS: ₹{Math.round(scenario.result_json.breakdown.paas?.total || 0)}
                </p>
                <p>
                  SaaS: ₹{Math.round(scenario.result_json.breakdown.saas?.total || 0)}
                </p>
                <p>
                  On-Premise: ₹
                  {Math.round(scenario.result_json.breakdown.onPremise?.total || 0)}
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

export default function ScenarioDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
          <p className="text-slate-400">Loading scenario...</p>
        </main>
      }
    >
      <ScenarioDetailContent params={params} />
    </Suspense>
  );
}
