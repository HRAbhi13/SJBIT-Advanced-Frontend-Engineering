import React, { useState } from "react";

type ViewStatus = "loading" | "empty" | "error" | "success";

interface Scholarship {
  id: number;
  title: string;
  amount: string;
  deadline: string;
  category: string;
}

const scholarshipList: Scholarship[] = [
  {
    id: 1,
    title: "National Merit Scholarship",
    amount: "₹25,000",
    deadline: "20 December 2026",
    category: "Merit Based",
  },
  {
    id: 2,
    title: "State Student Support Scheme",
    amount: "₹15,000",
    deadline: "28 December 2026",
    category: "Government",
  },
  {
    id: 3,
    title: "Future Engineers Grant",
    amount: "₹30,000",
    deadline: "05 January 2027",
    category: "Engineering",
  },
];

export const Mod05_StudentWorkspace: React.FC = () => {
  const [status, setStatus] = useState<ViewStatus>("success");

  const handleRetry = () => {
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-5 text-white md:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-indigo-400">
              Student Portal
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">
              Scholarship Notices
            </h1>
            <p className="mt-2 text-slate-400">
              Discover financial support for your education.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
            <p className="text-xs text-slate-400">Available Notices</p>
            <p className="text-2xl font-bold text-indigo-400">
              {status === "success" ? scholarshipList.length : 0}
            </p>
          </div>
        </div>

        {/* Status Testing Controls */}
        <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 text-lg font-semibold">
            Preview UI States
          </h2>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setStatus("loading")}
              className="rounded-lg bg-slate-700 px-5 py-2.5 text-sm font-semibold hover:bg-slate-600"
            >
              Loading
            </button>

            <button
              onClick={() => setStatus("empty")}
              className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold hover:bg-amber-500"
            >
              Empty
            </button>

            <button
              onClick={() => setStatus("error")}
              className="rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold hover:bg-rose-500"
            >
              Error
            </button>

            <button
              onClick={() => setStatus("success")}
              className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold hover:bg-emerald-500"
            >
              Success
            </button>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Current state:{" "}
            <span className="font-bold uppercase text-indigo-400">
              {status}
            </span>
          </p>
        </div>

        {/* Loading State */}
        {status === "loading" && (
          <div>
            <h2 className="mb-4 text-xl font-bold">Fetching Scholarships...</h2>

            <div className="grid gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                  <div className="mb-4 h-5 w-2/3 rounded bg-slate-700" />
                  <div className="mb-3 h-4 w-1/2 rounded bg-slate-800" />
                  <div className="mb-6 h-8 w-1/3 rounded bg-slate-700" />
                  <div className="h-9 w-full rounded-lg bg-slate-800" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {status === "empty" && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 px-6 py-16 text-center">
            <div className="mb-4 text-5xl">📭</div>
            <h2 className="text-2xl font-bold">No Scholarships Yet</h2>
            <p className="mx-auto mt-3 max-w-md text-slate-400">
              There are currently no scholarship notices available.
              Please check again later for new opportunities.
            </p>
            <button
              onClick={() => setStatus("success")}
              className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500"
            >
              View Sample Notices
            </button>
          </div>
        )}

        {/* Error State */}
        {status === "error" && (
          <div className="rounded-2xl border border-rose-900 bg-rose-950/40 px-6 py-16 text-center">
            <div className="mb-4 text-5xl">⚠️</div>
            <h2 className="text-2xl font-bold text-rose-300">
              Unable to Load Notices
            </h2>
            <p className="mt-3 text-slate-400">
              Something went wrong while retrieving scholarship information.
            </p>

            <button
              onClick={handleRetry}
              className="mt-6 rounded-lg bg-rose-600 px-7 py-3 font-semibold hover:bg-rose-500"
            >
              ↻ Retry
            </button>
          </div>
        )}

        {/* Success State */}
        {status === "success" && (
          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Latest Opportunities</h2>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                ● All Systems Active
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {scholarshipList.map((scholarship) => (
                <div
                  key={scholarship.id}
                  className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400">
                      {scholarship.category}
                    </span>
                    <span className="text-xl">🎓</span>
                  </div>

                  <h3 className="text-lg font-bold group-hover:text-indigo-400">
                    {scholarship.title}
                  </h3>

                  <p className="mt-4 text-sm text-slate-400">
                    Scholarship Amount
                  </p>

                  <p className="mt-1 text-3xl font-bold text-emerald-400">
                    {scholarship.amount}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">Application Deadline</p>
                      <p className="mt-1 text-sm font-medium">
                        {scholarship.deadline}
                      </p>
                    </div>

                    <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-500">
                      Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          SJBIT Student Workspace · Module 05 · Tri-State UI
        </div>
      </div>
    </div>
  );
};

export default Mod05_StudentWorkspace;