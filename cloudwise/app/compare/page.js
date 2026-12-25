"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ComparePage() {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/scenarios");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load scenarios");
        setScenarios(data.scenarios || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function getEstimate(s) {
    const raw = s.result_json ?? s.estimate ?? s.estimate_json ?? {};
    if (typeof raw === "string") {
      try {
        return JSON.parse(raw);
      } catch {
        return {};
      }
    }
    return raw || {};
  }

  return (
    <main className="min-h-screen bg-stone-50 text-slate-800 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-indigo-700">
              Compare Scenarios
            </h1>
            <p className="text-sm text-slate-500">
              Saved CloudWise estimates from Neon PostgreSQL
            </p>
          </div>
          <nav className="flex gap-5 text-sm">
            <Link href="/" className="text-slate-600 hover:text-indigo-700">
              Advisor
            </Link>
            <Link href="/compare" className="text-indigo-700 font-semibold">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-slate-600 hover:text-indigo-700"
            >
              How We Decide
            </Link>
            <Link
              href="/health"
              className="text-slate-500 hover:text-indigo-700"
            >
              /health
            </Link>
          </nav>
        </header>

        {loading ? (
          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-8 text-center text-slate-500">
            Loading saved scenarios...
          </div>
        ) : error ? (
          <div className="bg-white border border-rose-200 shadow-sm rounded-xl p-6 text-rose-700">
            Error: {error}
          </div>
        ) : scenarios.length === 0 ? (
          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-8 text-center text-slate-500">
            No saved scenarios yet. Go to{" "}
            <Link href="/" className="text-indigo-700 underline">
              Advisor
            </Link>{" "}
            to calculate and save one.
          </div>
        ) : (
          <div className="overflow-x-auto bg-white border border-stone-200 shadow-sm rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-100 text-slate-600 border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Recommendation</th>
                  <th className="py-3 px-4 font-semibold">On-Demand IaaS</th>
                  <th className="py-3 px-4 font-semibold">PaaS</th>
                  <th className="py-3 px-4 font-semibold">SaaS</th>
                  <th className="py-3 px-4 font-semibold">Waste Saved</th>
                  <th className="py-3 px-4 font-semibold">Link</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => {
                  const est = getEstimate(s);
                  const rec = est.recommendation || {};
                  const bd = est.breakdown || {};
                  return (
                    <tr
                      key={s.id}
                      className="border-b border-stone-100 hover:bg-stone-50 transition"
                    >
                      <td className="py-3 px-4 font-medium text-slate-800">
                        {s.name}
                      </td>
                      <td className="py-3 px-4 text-indigo-700 font-medium">
                        {rec.serviceModel || "—"} / {rec.deploymentModel || "—"}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        ₹{Math.round(bd.onDemandIaas?.total || 0)}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        ₹{Math.round(bd.paas?.total || 0)}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        ₹{Math.round(bd.saas?.total || 0)}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {est.elasticity?.overProvisionWastePct ?? 0}%
                      </td>
                      <td className="py-3 px-4">
                        <Link
                          href={`/scenario/${s.id}`}
                          className="text-indigo-700 hover:underline font-medium"
                        >
                          Open
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <footer className="text-center text-xs text-slate-500 border-t border-stone-200 pt-4">
          Sonali Singh · CSE35 · 2500320101171
        </footer>
      </div>
    </main>
  );
}
