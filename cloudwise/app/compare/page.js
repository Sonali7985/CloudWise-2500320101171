"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ComparePage() {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScenarios() {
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
    loadScenarios();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-emerald-400">Compare Scenarios</h1>
            <p className="text-sm text-slate-400">
              Saved CloudWise estimates from Neon PostgreSQL
            </p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="text-slate-300 hover:text-white">
              Advisor
            </Link>
            <Link href="/compare" className="text-emerald-300 font-medium">
              Compare
            </Link>
            <Link href="/how-we-decide" className="text-slate-300 hover:text-white">
              How We Decide
            </Link>
          </nav>
        </header>

        {loading && <p className="text-slate-400">Loading scenarios...</p>}
        {error && (
          <div className="rounded-xl border border-red-800 bg-red-950/40 p-4 text-red-300">
            Error: {error}
          </div>
        )}

        {!loading && !error && scenarios.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-400">
            No saved scenarios found yet.
          </div>
        )}

        {scenarios.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Recommendation</th>
                  <th className="p-3">On-Demand IaaS</th>
                  <th className="p-3">PaaS</th>
                  <th className="p-3">SaaS</th>
                  <th className="p-3">Waste Saved</th>
                  <th className="p-3">Link</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => {
                  const b = s.result_json?.breakdown || {};
                  const rec = s.result_json?.recommendation || {};
                  return (
                    <tr key={s.id} className="border-b border-slate-800/70">
                      <td className="p-3 font-medium">{s.name}</td>
                      <td className="p-3 text-emerald-300">
                        {rec.serviceModel || "-"} / {rec.deploymentModel || "-"}
                      </td>
                      <td className="p-3">
                        ₹{Math.round(b.onDemandIaas?.total || 0)}
                      </td>
                      <td className="p-3">₹{Math.round(b.paas?.total || 0)}</td>
                      <td className="p-3">₹{Math.round(b.saas?.total || 0)}</td>
                      <td className="p-3">
                        {s.result_json?.elasticity?.overProvisionWastePct ?? 0}%
                      </td>
                      <td className="p-3">
                        <Link
                          href={`/scenario/${s.id}`}
                          className="text-sky-400 hover:underline"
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
      </div>
    </main>
  );
}
