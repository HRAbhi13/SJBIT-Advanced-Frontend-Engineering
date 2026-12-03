import React, { useState } from "react";

type Device = "phone" | "tablet" | "laptop";

const courses = [
  {
    id: 1,
    icon: "💻",
    title: "Full Stack Development",
    category: "DEVELOPMENT",
    description: "Build powerful websites with modern frontend and backend technologies.",
    lessons: "24 Lessons",
    duration: "8 Weeks",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    icon: "🎨",
    title: "Creative UI/UX Design",
    category: "DESIGN",
    description: "Create beautiful interfaces and meaningful digital experiences.",
    lessons: "18 Lessons",
    duration: "6 Weeks",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    icon: "⚡",
    title: "Data Structures",
    category: "PROGRAMMING",
    description: "Master algorithms, logic building and problem-solving skills.",
    lessons: "32 Lessons",
    duration: "10 Weeks",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 4,
    icon: "🤖",
    title: "Artificial Intelligence",
    category: "TECHNOLOGY",
    description: "Explore machine learning and the future of intelligent systems.",
    lessons: "20 Lessons",
    duration: "7 Weeks",
    color: "from-orange-500 to-red-500",
  },
];

export const Mod08_StudentWorkspace: React.FC = () => {
  const [device, setDevice] = useState<Device>("laptop");

  const gridClass =
    device === "phone"
      ? "grid-cols-1"
      : device === "tablet"
      ? "grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  const previewWidth =
    device === "phone"
      ? "max-w-sm"
      : device === "tablet"
      ? "max-w-3xl"
      : "max-w-6xl";

  return (
    <div className="min-h-screen bg-[#080d19] text-white px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-lg bg-blue-500/15 px-3 py-1 text-xs font-bold tracking-widest text-blue-400">
                NEXUS ACADEMY
              </span>
              <span className="text-xs text-slate-500">STUDENT PORTAL</span>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Explore Your <span className="text-blue-400">Future.</span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Learn new skills. Build real projects. Become future-ready.
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-xl">
            👨‍🎓
          </div>
        </header>

        {/* STATS */}
        <section className="mb-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["04", "Available Courses"],
            ["94", "Total Lessons"],
            ["31", "Learning Hours"],
            ["100%", "Flexible Learning"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-800 bg-[#111a2b] p-4"
            >
              <h2 className="text-2xl font-black text-blue-400">{number}</h2>
              <p className="mt-1 text-xs text-slate-400">{label}</p>
            </div>
          ))}
        </section>

        {/* DEVICE CONTROLS */}
        <section className="mb-7 rounded-2xl border border-slate-800 bg-[#111a2b] p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold">Responsive Preview</h2>
              <p className="mt-1 text-xs text-slate-500">
                Switch devices to test the layout.
              </p>
            </div>

            <div className="flex rounded-xl border border-slate-700 bg-[#080d19] p-1">
              {(["phone", "tablet", "laptop"] as Device[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setDevice(item)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold capitalize transition ${
                    device === item
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item === "phone" && "📱 "}
                  {item === "tablet" && "📲 "}
                  {item === "laptop" && "💻 "}
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PREVIEW AREA */}
        <section
          className={`mx-auto rounded-3xl border border-slate-800 bg-[#0d1525] p-4 transition-all duration-500 sm:p-7 ${previewWidth}`}
        >
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Learning Library
              </p>
              <h2 className="mt-1 text-xl font-bold">Popular Courses</h2>
            </div>

            {device !== "phone" && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                ● Desktop Info
              </span>
            )}
          </div>

          {/* COURSE GRID */}
          <div className={`grid ${gridClass} gap-5`}>
            {courses.map((course) => (
              <article
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-700/70 bg-[#141f33] transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/30"
              >
                <div className={`h-1.5 bg-gradient-to-r ${course.color}`} />

                <div className="p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl">
                      {course.icon}
                    </div>

                    <span className="rounded-lg bg-slate-800 px-2 py-1 text-[9px] font-bold tracking-wider text-slate-400">
                      {course.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug transition group-hover:text-blue-400">
                    {course.title}
                  </h3>

                  <p className="mt-3 min-h-[60px] text-sm leading-relaxed text-slate-400">
                    {course.description}
                  </p>

                  <div className="my-5 flex flex-wrap gap-3 border-t border-slate-700 pt-4 text-xs text-slate-400">
                    <span>📚 {course.lessons}</span>
                    <span>⏱️ {course.duration}</span>
                  </div>

                  <button className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold transition hover:bg-blue-500 active:scale-95">
                    Explore Course →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* FOOTER */}
          <div className="mt-7 flex flex-col gap-2 border-t border-slate-800 pt-5 text-center text-xs text-slate-500 sm:flex-row sm:justify-between">
            <span>© 2026 NEXUS Academy</span>
            <span>Designed for every screen size ✦</span>
          </div>
        </section>

        {/* RESPONSIVE INFO */}
        <div className="mt-6 text-center text-xs text-slate-500">
          Current Preview:{" "}
          <span className="font-bold capitalize text-blue-400">{device}</span>
          {" "}· Responsive Grid Active
        </div>

      </div>
    </div>
  );
};