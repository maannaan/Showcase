"use client";

import { useEffect, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

type Health = {
  status?: string;
  database_configured?: boolean;
  redis_configured?: boolean;
  typesense_configured?: boolean;
};

export default function HomePage() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((r) => r.json())
      .then(setHealth)
      .catch((e) => setError(e instanceof Error ? e.message : "API unreachable"));
  }, []);

  const dbOk = health?.database_configured;
  const statusClass = health?.status === "ok" ? "ok" : health ? "warn" : "err";

  return (
    <main>
      <h1>Deplot Showcase</h1>
      <p>
        Fullstack demo repo for real Deplot testing — Next.js, FastAPI, PostgreSQL, Valkey,
        Typesense.
      </p>

      <div className="card">
        <p>
          API: <code>{API_BASE}</code>
        </p>
        {error && <p className="err">Error: {error}</p>}
        {health && (
          <>
            <p className={statusClass}>Health status: {health.status}</p>
            <ul>
              <li>DATABASE_URL configured: {dbOk ? "yes" : "no"}</li>
              <li>REDIS_URL configured: {health.redis_configured ? "yes" : "no"}</li>
              <li>Typesense configured: {health.typesense_configured ? "yes" : "no"}</li>
            </ul>
          </>
        )}
        {!health && !error && <p>Loading API health…</p>}
      </div>
    </main>
  );
}
