import React from "react";

export const Mod07_StudentWorkspace: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4 sm:p-8">

      <div className="w-full max-w-4xl rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-10">

        {/* TOP SECTION */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-8">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-blue-400">
              Student Membership
            </p>

            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              Elevate Your <span className="text-blue-400">Learning.</span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400">
              Everything you need to learn, build projects and prepare
              for your professional journey.
            </p>
          </div>

          <span className="w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-bold text-blue-400">
            ✦ PRO MEMBER
          </span>

        </div>

        {/* PRICE SECTION */}
        <div className="mb-8 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950 to-slate-800 p-6">

          <p className="text-sm text-slate-400">
            PRO STUDENT PLAN
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">
              ₹499
            </span>
            <span className="text-sm text-slate-400">
              / month
            </span>
          </div>

          <p className="mt-3 text-sm text-blue-300">
            Invest in your skills. Build your future.
          </p>

        </div>

        {/* FEATURES */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Plan Features
          </h2>

          <span className="text-xs text-slate-500">
            03 INCLUDED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">

          <div className="rounded-xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500">
            <div className="mb-4 text-3xl">💻</div>
            <h3 className="font-bold text-white">
              Developer Lab
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Practice coding and create real-world applications.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500">
            <div className="mb-4 text-3xl">📚</div>
            <h3 className="font-bold text-white">
              Premium Courses
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Explore structured courses and learning resources.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500">
            <div className="mb-4 text-3xl">🚀</div>
            <h3 className="font-bold text-white">
              Career Support
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Prepare for interviews and placement opportunities.
            </p>
          </div>

        </div>

        {/* BENEFITS */}
        <div className="my-8 space-y-3">

          <p className="text-sm font-semibold text-slate-300">
            Your membership includes:
          </p>

          <p className="text-sm text-slate-400">
            <span className="mr-2 text-blue-400">✓</span>
            Unlimited access to learning resources
          </p>

          <p className="text-sm text-slate-400">
            <span className="mr-2 text-blue-400">✓</span>
            Exclusive project challenges
          </p>

          <p className="text-sm text-slate-400">
            <span className="mr-2 text-blue-400">✓</span>
            Priority workshop access
          </p>

        </div>

        {/* BUTTON */}
        <button
          type="button"
          className="w-full rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition duration-300 hover:bg-blue-700"
        >
          Get Started with Pro →
        </button>

        <p className="mt-5 text-center text-xs text-slate-600">
          Designed for ambitious students · 2026
        </p>

      </div>
    </div>
  );
};

export default Mod07_StudentWorkspace;