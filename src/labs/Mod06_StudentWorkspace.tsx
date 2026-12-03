import React, { useCallback, useEffect, useState } from "react";

// ==========================================
// 1. CUSTOM REUSABLE FETCH HOOK
// ==========================================

interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

function useFetch<T = any>(url: string): FetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  const refetch = useCallback(() => {
    setRefreshCount((count) => count + 1);
  }, []);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const result = await response.json();

        if (isActive) {
          setData(result);
        }
      } catch (err) {
        if (isActive && !controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Something went wrong"
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [url, refreshCount]);

  return { data, loading, error, refetch };
}

// ==========================================
// 2. DATA TYPES
// ==========================================

interface Book {
  id: number;
  title: string;
  author: string;
}

interface Club {
  id: number;
  name: string;
  description: string;
}

// ==========================================
// 3. WIDGET ONE - DIGITAL LIBRARY
// ==========================================

const BooksWidget: React.FC = () => {
  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch<Book[]>("/api/books");

  // Demo fallback data for when the API is unavailable
  const demoBooks: Book[] = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "Atomic Habits", author: "James Clear" },
    { id: 3, title: "The Pragmatic Programmer", author: "David Thomas" },
  ];

  const books = Array.isArray(data) ? data : demoBooks;

  return (
    <section className="rounded-2xl border border-cyan-500/20 bg-slate-900 p-6 shadow-xl shadow-cyan-950/20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[3px] text-cyan-400">
            Resource Center
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            📚 Digital Library
          </h2>
        </div>

        <span className="rounded-xl bg-cyan-500/10 p-3 text-2xl">
          📖
        </span>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm text-slate-400">
          {loading ? "Syncing library..." : "Library collection"}
        </span>

        <button
          onClick={refetch}
          disabled={loading}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20 disabled:opacity-50"
        >
          🔄 Refetch
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-slate-800"
            />
          ))}
        </div>
      ) : (
        <>
          {error && (
            <p className="mb-4 rounded-lg bg-amber-500/10 p-3 text-xs text-amber-300">
              API unavailable: {error}. Showing sample books.
            </p>
          )}

          <div className="space-y-3">
            {books.map((book) => (
              <div
                key={book.id}
                className="rounded-xl border border-slate-700 bg-slate-800/70 p-4 transition hover:border-cyan-400/50"
              >
                <h3 className="font-semibold text-white">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Author: {book.author}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-5 border-t border-slate-800 pt-4 text-xs text-slate-500">
        Endpoint: /api/books
      </div>
    </section>
  );
};

// ==========================================
// 4. WIDGET TWO - CAMPUS CLUB NETWORK
// ==========================================

const ClubsWidget: React.FC = () => {
  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch<Club[]>("/api/clubs");

  const demoClubs: Club[] = [
    {
      id: 1,
      name: "TechVeda",
      description: "Technology, innovation and development.",
    },
    {
      id: 2,
      name: "Code Warriors",
      description: "Competitive programming and DSA.",
    },
    {
      id: 3,
      name: "Creative Minds",
      description: "Design, photography and creativity.",
    },
  ];

  const clubs = Array.isArray(data) ? data : demoClubs;

  return (
    <section className="rounded-2xl border border-violet-500/20 bg-slate-900 p-6 shadow-xl shadow-violet-950/20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[3px] text-violet-400">
            Student Community
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            🏛️ Campus Clubs
          </h2>
        </div>

        <span className="rounded-xl bg-violet-500/10 p-3 text-2xl">
          🌐
        </span>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm text-slate-400">
          {loading ? "Discovering clubs..." : "Active communities"}
        </span>

        <button
          onClick={refetch}
          disabled={loading}
          className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/20 disabled:opacity-50"
        >
          🔄 Refetch
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-20 animate-pulse rounded-xl bg-slate-800"
            />
          ))}
        </div>
      ) : (
        <>
          {error && (
            <p className="mb-4 rounded-lg bg-amber-500/10 p-3 text-xs text-amber-300">
              API unavailable: {error}. Showing sample clubs.
            </p>
          )}

          <div className="space-y-3">
            {clubs.map((club) => (
              <div
                key={club.id}
                className="rounded-xl border border-slate-700 bg-slate-800/70 p-4 transition hover:border-violet-400/50"
              >
                <h3 className="font-semibold text-white">
                  {club.name}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {club.description}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-5 border-t border-slate-800 pt-4 text-xs text-slate-500">
        Endpoint: /api/clubs
      </div>
    </section>
  );
};

// ==========================================
// 5. MAIN WORKSPACE
// ==========================================

export const Mod06_StudentWorkspace: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#080d1b] p-5 text-white md:p-10">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Live Data Dashboard
          </div>

          <h1 className="text-4xl font-black tracking-tight md:text-5xl">
            Campus <span className="text-cyan-400">Intelligence</span>
          </h1>

          <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
            One reusable React hook. Two independent data widgets.
            Refresh your campus information whenever you need it.
          </p>
        </header>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Custom Hooks</p>
            <p className="mt-2 text-3xl font-bold text-cyan-400">01</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Connected Widgets</p>
            <p className="mt-2 text-3xl font-bold text-violet-400">02</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">API Endpoints</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">02</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <BooksWidget />
          <ClubsWidget />
        </div>

        <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          SJBIT · Advanced Frontend Engineering · Module 06
          <br />
          Powered by reusable useFetch(url)
        </footer>

      </div>
    </main>
  );
};

export default Mod06_StudentWorkspace;