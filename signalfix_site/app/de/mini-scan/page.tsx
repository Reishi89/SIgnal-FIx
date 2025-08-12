"use client";
import { useState } from "react";
import axios from "axios";

export default function MiniScan({ params }: { params: { locale: string }}) {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      const { data } = await axios.post(`/api/miniscan`, { url, email, locale: params.locale });
      setResult(data);
    } catch (e: any) {
      setError(e?.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container py-14">
      <h1 className="text-2xl md:text-3xl font-semibold">Instant mini‑scan</h1>
      <p className="muted mt-1">See 3 issues now. Get the full 25‑page audit + Statement draft by email.</p>
      <div className="glass card mt-5 flex flex-col md:flex-row gap-3 items-center">
        <input className="flex-1 w-full md:w-2/3 h-12 rounded-full border border-[color:var(--border)] bg-[rgba(255,255,255,0.03)] px-4 outline-none"
               placeholder="https://yourdomain.com" value={url} onChange={e=>setUrl(e.target.value)} />
        <input className="flex-1 w-full md:w-1/3 h-12 rounded-full border border-[color:var(--border)] bg-[rgba(255,255,255,0.03)] px-4 outline-none"
               placeholder="email@domain.com" value={email} onChange={e=>setEmail(e.target.value)} />
        <button onClick={submit} className="btn btn-accent w-full md:w-auto" disabled={loading || !url}>
          { loading ? "Scanning..." : "Run mini‑scan" }
        </button>
      </div>
      {error && <div className="mt-4 text-red-400">{error}</div>}
      {result && (
        <div className="mt-6 glass card">
          <h2 className="text-xl font-semibold">Top Findings</h2>
          <ul className="mt-3 text-sm space-y-3">
            {result.issues.map((it: any, i: number)=>(
              <li key={i}>
                <div className="font-medium">{it.title}</div>
                <div className="muted">{it.description}</div>
                <div className="muted">WCAG {it.wcag} → EN 301 549 {it.en} — <span className="text-white/90">Page:</span> {it.page} — <span className="text-white/90">Selector:</span> {it.selector}</div>
              </li>
            ))}
          </ul>
          <div className="mt-4 muted">
            A full report with screenshots, steps, and a draft Accessibility Statement will be emailed.
          </div>
        </div>
      )}
    </section>
  );
}
