"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

const DEFAULT_CURVE = Array.from({ length: 24 }, (_, h) =>
  h >= 8 && h <= 17 ? 240 : h >= 18 && h <= 21 ? 120 : 25
);

export default function HomePage() {
  const [name, setName] = useState("College ERP");
  const [users, setUsers] = useState(500);
  const [storageGb, setStorageGb] = useState(200);
  const [dataOutGb, setDataOutGb] = useState(300);
  const [vmSize, setVmSize] = useState("medium");
  const [needsOsControl, setNeedsOsControl] = useState(false);
  const [dataOnCampus, setDataOnCampus] = useState(false);
  const [rpsCurve, setRpsCurve] = useState(DEFAULT_CURVE);
  const [result, setResult] = useState(null);
  const [savedScenarios, setSavedScenarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchScenarios() {
    try {
      const res = await fetch("/api/scenarios");
      const data = await res.json();
      if (res.ok) setSavedScenarios(data.scenarios || []);
    } catch {
      // ignore initial error
    }
  }

  useEffect(() => {
    fetchScenarios();
  }, []);

  function applyPreset(type) {
    if (type === "erp") {
      setName("College ERP");
      setUsers(500);
      setStorageGb(200);
      setDataOutGb(300);
      setRpsCurve(
        Array.from({ length: 24 }, (_, h) =>
          h >= 8 && h <= 17 ? 240 : h >= 18 && h <= 21 ? 120 : 25
        )
      );
    } else {
      setName("Food Delivery Peak");
      setUsers(2000);
      setStorageGb(500);
      setDataOutGb(1000);
      setRpsCurve(
        Array.from({ length: 24 }, (_, h) =>
          (h >= 12 && h <= 14) || (h >= 19 && h <= 22)
            ? 320
            : h >= 8 && h <= 23
            ? 110
            : 30
        )
      );
    }
  }

  async function handleEstimate(e) {
    e?.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          users: Number(users),
          storageGb: Number(storageGb),
          dataOutGb: Number(dataOutGb),
          vmSize,
          needsOsControl,
          dataOnCampus,
          rpsCurve,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Estimate failed");
      setResult(data);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/scenarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          users: Number(users),
          storageGb: Number(storageGb),
          dataOutGb: Number(dataOutGb),
          vmSize,
          needsOsControl,
          dataOnCampus,
          rpsCurve,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setMessage(`Saved! Shareable link: /scenario/${data.scenario.id}`);
      fetchScenarios();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-stone-50 text-slate-800 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-indigo-700">CloudWise</h1>
            <p className="text-sm text-slate-500">
              Cloud cost estimator for campus &amp; small apps
            </p>
          </div>
          <nav className="flex gap-5 text-sm">
            <Link href="/" className="text-indigo-700 font-semibold">
              Advisor
            </Link>
            <Link href="/compare" className="text-slate-600 hover:text-indigo-700">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-slate-600 hover:text-indigo-700"
            >
              How We Decide
            </Link>
            <Link href="/health" className="text-slate-500 hover:text-indigo-700">
              /health
            </Link>
          </nav>
        </header>

        <section className="grid md:grid-cols-3 gap-6">
          <form
            onSubmit={handleEstimate}
            className="md:col-span-1 bg-white border border-stone-200 shadow-sm rounded-xl p-5 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg text-slate-800">
                Scenario Inputs
              </h2>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => applyPreset("erp")}
                  className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100"
                >
                  ERP Preset
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("food")}
                  className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100"
                >
                  Food Preset
                </button>
              </div>
            </div>

            <label className="block text-sm">
              <span className="text-slate-600 font-medium">Scenario Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg bg-stone-50 border border-stone-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-indigo-500"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="text-slate-600 font-medium">Users</span>
                <input
                  type="number"
                  value={users}
                  onChange={(e) => setUsers(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-stone-50 border border-stone-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 font-medium">Storage (GB)</span>
                <input
                  type="number"
                  value={storageGb}
                  onChange={(e) => setStorageGb(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-stone-50 border border-stone-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="text-slate-600 font-medium">Data Out (GB)</span>
                <input
                  type="number"
                  value={dataOutGb}
                  onChange={(e) => setDataOutGb(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-stone-50 border border-stone-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 font-medium">VM Size</span>
                <select
                  value={vmSize}
                  onChange={(e) => setVmSize(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-stone-50 border border-stone-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-indigo-500"
                >
                  <option value="small">Small (2 vCPU, 4 GB)</option>
                  <option value="medium">Medium (4 vCPU, 8 GB)</option>
                  <option value="large">Large (8 vCPU, 16 GB)</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={needsOsControl}
                onChange={(e) => setNeedsOsControl(e.target.checked)}
                className="accent-indigo-600"
              />
              Need OS-level control
            </label>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={dataOnCampus}
                onChange={(e) => setDataOnCampus(e.target.checked)}
                className="accent-indigo-600"
              />
              Data must stay on campus
            </label>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition"
              >
                {loading ? "Calculating..." : "Calculate"}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="px-4 bg-stone-100 hover:bg-stone-200 text-slate-700 border border-stone-300 font-medium py-2 rounded-lg transition"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>

            {message && (
              <p className="text-xs text-indigo-700 break-all">{message}</p>
            )}
          </form>

          <div className="md:col-span-2 space-y-6">
            {!result ? (
              <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-10 text-center text-slate-500">
                Run <strong>Calculate</strong> to compare monthly costs and
                hourly scaling.
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-5">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Recommended Model
                    </p>
                    <p className="text-2xl font-bold text-indigo-700 mt-1">
                      {result.recommendation.serviceModel} /{" "}
                      {result.recommendation.deploymentModel}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                      {result.recommendation.reasons.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-5 space-y-1.5 text-sm text-slate-700">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Monthly Cost Comparison
                    </p>
                    <p>
                      On-Demand IaaS:{" "}
                      <strong className="text-slate-900">
                        ₹{Math.round(result.breakdown.onDemandIaas.total)}
                      </strong>
                    </p>
                    <p>
                      Reserved IaaS:{" "}
                      <strong className="text-slate-900">
                        ₹{Math.round(result.breakdown.reservedIaas.total)}
                      </strong>
                    </p>
                    <p>
                      PaaS:{" "}
                      <strong className="text-slate-900">
                        ₹{Math.round(result.breakdown.paas.total)}
                      </strong>
                    </p>
                    <p>
                      SaaS:{" "}
                      <strong className="text-slate-900">
                        ₹{Math.round(result.breakdown.saas.total)}
                      </strong>
                    </p>
                    <p>
                      On-Premise:{" "}
                      <strong className="text-slate-900">
                        ₹{Math.round(result.breakdown.onPremise.total)}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-5">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-slate-800">
                      24-Hour Elasticity Simulation
                    </h3>
                    <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
                      Waste saved: {result.elasticity.overProvisionWastePct}%
                    </span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={result.elasticity.hourly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                        <XAxis dataKey="hour" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="needed"
                          stroke="#6366f1"
                          strokeWidth={2}
                          name="Needed Instances"
                        />
                        <Line
                          type="monotone"
                          dataKey="running"
                          stroke="#0d9488"
                          strokeWidth={2}
                          name="Running Instances"
                        />
                        <Line
                          type="monotone"
                          dataKey="fixedPeak"
                          stroke="#e11d48"
                          strokeWidth={2}
                          name="Fixed Peak"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="bg-white border border-stone-200 shadow-sm rounded-xl p-5">
          <h2 className="font-semibold text-lg text-slate-800 mb-3">
            Saved Scenarios
          </h2>
          {savedScenarios.length === 0 ? (
            <p className="text-sm text-slate-500">No scenarios saved yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {savedScenarios.map((s) => (
                <Link
                  key={s.id}
                  href={`/scenario/${s.id}`}
                  className="block rounded-lg border border-stone-200 bg-stone-50 p-3 hover:border-indigo-400 transition"
                >
                  <p className="font-medium text-slate-800">{s.name}</p>
                  <p className="text-xs text-slate-500 mt-1">ID: {s.id}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <footer className="text-center text-xs text-slate-500 border-t border-stone-200 pt-4">
          Sonali Singh · CSE35 · 2500320101171
        </footer>
      </div>
    </main>
  );
}
