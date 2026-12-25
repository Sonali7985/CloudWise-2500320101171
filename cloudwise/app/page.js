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
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-sky-400">CloudWise</h1>
            <p className="text-sm text-zinc-400">
              Cloud cost estimator for campus &amp; small apps
            </p>
          </div>
          <nav className="flex gap-4 text-sm">
            <Link href="/" className="text-sky-400 font-medium">
              Advisor
            </Link>
            <Link href="/compare" className="text-zinc-300 hover:text-white">
              Compare
            </Link>
            <Link
              href="/how-we-decide"
              className="text-zinc-300 hover:text-white"
            >
              How We Decide
            </Link>
            <Link href="/health" className="text-zinc-400 hover:text-white">
              /health
            </Link>
          </nav>
        </header>

        <section className="grid md:grid-cols-3 gap-6">
          <form
            onSubmit={handleEstimate}
            className="md:col-span-1 bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">Scenario Inputs</h2>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => applyPreset("erp")}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700"
                >
                  ERP Preset
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("food")}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700"
                >
                  Food Preset
                </button>
              </div>
            </div>

            <label className="block text-sm">
              <span className="text-zinc-300">Scenario Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded bg-zinc-950 border border-zinc-700 px-3 py-2"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="text-zinc-300">Users</span>
                <input
                  type="number"
                  value={users}
                  onChange={(e) => setUsers(e.target.value)}
                  className="mt-1 w-full rounded bg-zinc-950 border border-zinc-700 px-3 py-2"
                />
              </label>
              <label className="block text-sm">
                <span className="text-zinc-300">Storage (GB)</span>
                <input
                  type="number"
                  value={storageGb}
                  onChange={(e) => setStorageGb(e.target.value)}
                  className="mt-1 w-full rounded bg-zinc-950 border border-zinc-700 px-3 py-2"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="text-zinc-300">Data Out (GB)</span>
                <input
                  type="number"
                  value={dataOutGb}
                  onChange={(e) => setDataOutGb(e.target.value)}
                  className="mt-1 w-full rounded bg-zinc-950 border border-zinc-700 px-3 py-2"
                />
              </label>
              <label className="block text-sm">
                <span className="text-zinc-300">VM Size</span>
                <select
                  value={vmSize}
                  onChange={(e) => setVmSize(e.target.value)}
                  className="mt-1 w-full rounded bg-zinc-950 border border-zinc-700 px-3 py-2"
                >
                  <option value="small">Small (2 vCPU, 4 GB)</option>
                  <option value="medium">Medium (4 vCPU, 8 GB)</option>
                  <option value="large">Large (8 vCPU, 16 GB)</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={needsOsControl}
                onChange={(e) => setNeedsOsControl(e.target.checked)}
              />
              Need OS-level control
            </label>

            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={dataOnCampus}
                onChange={(e) => setDataOnCampus(e.target.checked)}
              />
              Data must stay on campus
            </label>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold py-2 rounded"
              >
                {loading ? "Calculating..." : "Calculate"}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="px-4 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-2 rounded"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>

            {message && (
              <p className="text-xs text-sky-400 break-all">{message}</p>
            )}
          </form>

          <div className="md:col-span-2 space-y-6">
            {!result ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center text-zinc-400">
                Run <strong>Calculate</strong> to compare monthly costs and
                hourly scaling.
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <p className="text-xs uppercase text-zinc-400">
                      Recommended Model
                    </p>
                    <p className="text-2xl font-bold text-sky-400 mt-1">
                      {result.recommendation.serviceModel} /{" "}
                      {result.recommendation.deploymentModel}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-zinc-300">
                      {result.recommendation.reasons.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-1 text-sm">
                    <p className="text-xs uppercase text-zinc-400">
                      Monthly Cost Comparison
                    </p>
                    <p>
                      On-Demand IaaS:{" "}
                      <strong>
                        ₹{Math.round(result.breakdown.onDemandIaas.total)}
                      </strong>
                    </p>
                    <p>
                      Reserved IaaS:{" "}
                      <strong>
                        ₹{Math.round(result.breakdown.reservedIaas.total)}
                      </strong>
                    </p>
                    <p>
                      PaaS:{" "}
                      <strong>₹{Math.round(result.breakdown.paas.total)}</strong>
                    </p>
                    <p>
                      SaaS:{" "}
                      <strong>₹{Math.round(result.breakdown.saas.total)}</strong>
                    </p>
                    <p>
                      On-Premise:{" "}
                      <strong>
                        ₹{Math.round(result.breakdown.onPremise.total)}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold">
                      24-Hour Elasticity Simulation
                    </h3>
                    <span className="text-xs text-sky-400">
                      Over-provision waste saved:{" "}
                      {result.elasticity.overProvisionWastePct}%
                    </span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={result.elasticity.hourly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                        <XAxis dataKey="hour" stroke="#a1a1aa" />
                        <YAxis stroke="#a1a1aa" />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="needed"
                          stroke="#38bdf8"
                          name="Needed Instances"
                        />
                        <Line
                          type="monotone"
                          dataKey="running"
                          stroke="#fbbf24"
                          name="Running Instances"
                        />
                        <Line
                          type="monotone"
                          dataKey="fixedPeak"
                          stroke="#fb7185"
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

        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h2 className="font-semibold text-lg mb-3">Saved Scenarios</h2>
          {savedScenarios.length === 0 ? (
            <p className="text-sm text-zinc-400">No scenarios saved yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {savedScenarios.map((s) => (
                <Link
                  key={s.id}
                  href={`/scenario/${s.id}`}
                  className="block rounded-lg border border-zinc-800 bg-zinc-950 p-3 hover:border-sky-500"
                >
                  <p className="font-medium">{s.name}</p>
                  <p className="text-xs text-zinc-400 mt-1">ID: {s.id}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <footer className="text-center text-xs text-zinc-500 border-t border-zinc-800 pt-4">
          Sonali Singh · CSE35 · 2500320101171
        </footer>
      </div>
    </main>
  );
}
