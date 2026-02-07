"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";

type Course = {
  id: string;
  title: string;
  category: "Web" | "AI" | "Design" | "Business";
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  oldPrice?: number;
  duration: string;
  lessons: number;
  rating: number;
  students: number;
  tag: "Bestseller" | "New" | "Pro";
  short: string;
};

const coursesData: Course[] = [
  {
    id: "nextjs-masterclass",
    title: "Next.js Masterclass (App Router) — Build Production UIs",
    short: "Modern UI, routing, performance, deployment — everything.",
    category: "Web",
    level: "Intermediate",
    price: 39,
    oldPrice: 79,
    duration: "6 Weeks",
    lessons: 54,
    rating: 4.8,
    students: 12450,
    tag: "Bestseller",
  },
  {
    id: "ai-for-everyone",
    title: "AI for Everyone — Prompting, Tools & Real Workflows",
    short: "AI tools, prompting, automation and productivity systems.",
    category: "AI",
    level: "Beginner",
    price: 29,
    oldPrice: 59,
    duration: "4 Weeks",
    lessons: 32,
    rating: 4.7,
    students: 18120,
    tag: "New",
  },
  {
    id: "uiux-design-system",
    title: "UI/UX Design System — Figma to Pixel-Perfect Product",
    short: "Design systems, components, spacing, typography & UX.",
    category: "Design",
    level: "Intermediate",
    price: 35,
    oldPrice: 70,
    duration: "5 Weeks",
    lessons: 41,
    rating: 4.9,
    students: 9320,
    tag: "Pro",
  },
  {
    id: "freelancing-blueprint",
    title: "Freelancing Blueprint — Get Clients & Build a Brand",
    short: "Portfolio, pricing, proposals, client handling & growth.",
    category: "Business",
    level: "Beginner",
    price: 25,
    oldPrice: 50,
    duration: "3 Weeks",
    lessons: 28,
    rating: 4.6,
    students: 20740,
    tag: "Bestseller",
  },
  {
    id: "typescript-pro",
    title: "TypeScript Pro — Write Clean, Safe & Scalable Code",
    short: "Types, generics, patterns, architecture & best practices.",
    category: "Web",
    level: "Advanced",
    price: 34,
    oldPrice: 68,
    duration: "4 Weeks",
    lessons: 36,
    rating: 4.8,
    students: 11110,
    tag: "Pro",
  },
  {
    id: "build-ai-apps",
    title: "Build AI Apps — From Idea to Working Product (No Hype)",
    short: "Ship real AI apps with clean UX and practical features.",
    category: "AI",
    level: "Intermediate",
    price: 44,
    oldPrice: 89,
    duration: "6 Weeks",
    lessons: 58,
    rating: 4.7,
    students: 7850,
    tag: "New",
  },
];

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

/** ✅ Premium Navbar with Mobile Menu (No packages) */
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 p-[1px] shadow-[0_0_30px_rgba(99,102,241,0.35)]">
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#070812]">
              <span className="text-lg font-bold">S</span>
            </div>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">
              SkillSphere
            </div>
            <div className="text-xs text-white/60">
              Learn. Build. Level Up.
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link href="/" className="text-sm text-white hover:text-white transition">
            Home
          </Link>
          <a href="#courses" className="text-sm text-white/80 hover:text-white transition">
            Courses
          </a>
          <Link href="/about" className="text-sm text-white/80 hover:text-white transition">
            About
          </Link>
          <Link href="/contact" className="text-sm text-white/80 hover:text-white transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/checkout"
            className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/85 hover:bg-white/10 transition md:inline-flex"
          >
            Pricing
          </Link>

          <Link
            href="/contact"
            className="rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_40px_rgba(34,197,94,0.18)] hover:opacity-95 transition"
          >
            Join Now
          </Link>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen((s) => !s)}
            className="md:hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/10 transition"
            aria-label="Open Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden border-t border-white/10 bg-black/30 backdrop-blur-xl transition-all duration-300 ${
          open ? "max-h-72" : "max-h-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-3">
          <Link onClick={() => setOpen(false)} href="/" className="text-sm text-white/90">
            Home
          </Link>
          <a onClick={() => setOpen(false)} href="#courses" className="text-sm text-white/80">
            Courses
          </a>
          <Link onClick={() => setOpen(false)} href="/about" className="text-sm text-white/80">
            About
          </Link>
          <Link onClick={() => setOpen(false)} href="/contact" className="text-sm text-white/80">
            Contact
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/checkout"
            className="mt-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-5 py-3 text-center text-sm font-bold text-black"
          >
            View Plans
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-lg font-semibold">
              <span className="shimmerText">SkillSphere</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-white/70">
              Premium online courses built for real-world skills. Learn with
              clarity, practice with projects, and grow with confidence.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold text-white/90">Pages</div>
              <div className="mt-3 space-y-2 text-sm text-white/70">
                <Link href="/" className="block hover:text-white transition">
                  Home
                </Link>
                <Link href="/about" className="block hover:text-white transition">
                  About
                </Link>
                <Link href="/contact" className="block hover:text-white transition">
                  Contact
                </Link>
                <Link href="/checkout" className="block hover:text-white transition">
                  Pricing
                </Link>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-white/90">Popular</div>
              <div className="mt-3 space-y-2 text-sm text-white/70">
                <a href="#courses" className="block hover:text-white transition">
                  Next.js
                </a>
                <a href="#courses" className="block hover:text-white transition">
                  TypeScript
                </a>
                <a href="#courses" className="block hover:text-white transition">
                  UI/UX
                </a>
                <a href="#courses" className="block hover:text-white transition">
                  Freelancing
                </a>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-white/90">Contact</div>
              <div className="mt-3 space-y-2 text-sm text-white/70">
                <div>support@skillsphere.com</div>
                <div>+92 300 1234567</div>
                <div>Pakistan • Remote</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} SkillSphere. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="hover:text-white/80 transition cursor-default">
              Privacy
            </span>
            <span className="hover:text-white/80 transition cursor-default">
              Terms
            </span>
            <span className="hover:text-white/80 transition cursor-default">
              Cookies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<
    "All" | "Web" | "AI" | "Design" | "Business"
  >("All");

  const filtered = useMemo(() => {
    return coursesData.filter((c) => {
      const matchesCategory = category === "All" ? true : c.category === category;
      const matchesQuery =
        query.trim().length === 0
          ? true
          : (c.title + " " + c.level + " " + c.category + " " + c.short)
              .toLowerCase()
              .includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[95px]" />
          <div className="absolute top-20 right-[-120px] h-[440px] w-[440px] rounded-full bg-emerald-400/15 blur-[110px]" />
          <div className="absolute bottom-[-140px] left-[-120px] h-[560px] w-[560px] rounded-full bg-purple-500/20 blur-[110px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-14 md:pb-20 md:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="fadeUp">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Premium Learning</Badge>
                <Badge>Real Projects</Badge>
                <Badge>Certificates</Badge>
                <Badge>Mentor Support</Badge>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
                Learn skills that actually{" "}
                <span className="shimmerText">upgrade your life</span>.
              </h1>

              <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
                SkillSphere is a premium learning platform for developers,
                designers and freelancers. Clear lessons, real projects, and
                clean roadmaps.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#courses"
                  className="glowPulse inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-6 py-3 text-sm font-bold text-black shadow-[0_0_45px_rgba(99,102,241,0.25)] hover:opacity-95 transition"
                >
                  Explore Courses
                </a>

                <Link
                  href="/checkout"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                >
                  View Plans
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-extrabold">120+</div>
                  <div className="text-xs text-white/60">Courses</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-extrabold">50k+</div>
                  <div className="text-xs text-white/60">Students</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-extrabold">4.8★</div>
                  <div className="text-xs text-white/60">Avg Rating</div>
                </div>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative fadeUp">
              <div className="floaty relative rounded-[28px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_0_60px_rgba(99,102,241,0.18)]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/60">Today</div>
                    <div className="mt-1 text-xl font-bold">
                      Your Learning Dashboard
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-xs text-white/70">
                    Live
                  </div>
                </div>

                <div className="mt-6 grid gap-4">
                  {[
                    { title: "Next.js App Router", progress: 76 },
                    { title: "TypeScript Pro", progress: 58 },
                    { title: "UI/UX Design System", progress: 44 },
                  ].map((x) => (
                    <div
                      key={x.title}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold">{x.title}</div>
                        <div className="text-xs text-white/60">
                          {x.progress}%
                        </div>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"
                          style={{ width: `${x.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="text-sm font-semibold">
                    SkillSphere Advantage
                  </div>
                  <p className="mt-2 text-sm text-white/70">
                    Learn fast with structured lessons, practice projects, and
                    mentor guidance.
                  </p>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-emerald-400/15 blur-[40px]" />
              <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-indigo-500/20 blur-[45px]" />
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="relative">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-sm text-white/60">Top Picks</div>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                Pick a course. Start building.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/70 md:text-base">
                Click any course to open the detail page. Everything is clean,
                premium and portfolio-ready.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 placeholder:text-white/35 outline-none focus:border-indigo-500/40"
              />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as typeof category)
                }
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none focus:border-indigo-500/40"
              >
                <option value="All">All</option>
                <option value="Web">Web</option>
                <option value="AI">AI</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
              </select>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {filtered.map((c, idx) => (
              <div
                key={c.id}
                className="fadeUp group rounded-[26px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_0_45px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-white/20"
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">
                        {c.category}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">
                        {c.level}
                      </span>
                      <span className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-3 py-1 text-xs font-semibold text-black">
                        {c.tag}
                      </span>
                    </div>

                    <div className="mt-4 text-lg font-bold leading-snug">
                      {c.title}
                    </div>

                    <p className="mt-2 text-sm text-white/70">{c.short}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/70">
                      <span>{c.duration}</span>
                      <span className="text-white/35">•</span>
                      <span>{c.lessons} lessons</span>
                      <span className="text-white/35">•</span>
                      <span>{c.rating}★</span>
                      <span className="text-white/35">•</span>
                      <span>{c.students.toLocaleString()} students</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-right">
                    <div className="text-xs text-white/60">Price</div>
                    <div className="mt-1 text-2xl font-extrabold">
                      ${c.price}
                    </div>
                    {c.oldPrice && (
                      <div className="text-xs text-white/45 line-through">
                        ${c.oldPrice}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href={`/courses/${c.id}`}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/checkout?course=${encodeURIComponent(c.id)}`}
                    className="rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-5 py-3 text-center text-sm font-bold text-black hover:opacity-95 transition"
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
              No courses found. Try a different keyword or category.
            </div>
          )}
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 pb-14 md:pb-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-sm text-white/60">Top Instructors</div>
              <h3 className="mt-2 text-3xl font-extrabold">
                Learn from people who actually build.
              </h3>
            </div>
            <Link
              href="/about"
              className="hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition md:inline-flex"
            >
              Meet the Team
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Ayesha Khan",
                role: "Senior Frontend Engineer",
                desc: "Next.js • TypeScript • UI Architecture",
              },
              {
                name: "Hassan Raza",
                role: "AI Product Builder",
                desc: "Prompting • Automation • AI Workflows",
              },
              {
                name: "Sara Malik",
                role: "Product Designer",
                desc: "Design Systems • UX • Figma",
              },
            ].map((x, i) => (
              <div
                key={x.name}
                className="fadeUp rounded-[28px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-bold">{x.name}</div>
                    <div className="mt-1 text-sm text-white/70">{x.role}</div>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 p-[1px]">
                    <div className="h-full w-full rounded-2xl bg-[#070812] flex items-center justify-center text-sm font-bold">
                      {x.name.split(" ")[0][0]}
                      {x.name.split(" ")[1][0]}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-white/70">{x.desc}</p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-xs text-white/70">
                  Verified Instructor ✓
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 pb-16 md:pb-24">
          <div className="rounded-[34px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7 md:p-10">
            <div className="flex flex-col gap-2">
              <div className="text-sm text-white/60">Testimonials</div>
              <h3 className="text-3xl font-extrabold">
                Students love the clarity.
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-white/70 md:text-base">
                No fluff. No confusion. Just clean lessons, real projects, and
                premium UI.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  name: "Ali (Student)",
                  msg: "Next.js course ne meri portfolio site ka level hi change kar diya. UI bhi premium aur code bhi clean!",
                },
                {
                  name: "Fatima (Freelancer)",
                  msg: "Freelancing blueprint se mujhe clients milna start ho gaye. Ab confidence different level ka hai.",
                },
                {
                  name: "Usman (Designer)",
                  msg: "UI/UX design system course is honestly best. Har cheez practical and modern.",
                },
              ].map((x, i) => (
                <div
                  key={x.name}
                  className="fadeUp rounded-[28px] border border-white/10 bg-black/25 p-6"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="text-sm text-white/70">“{x.msg}”</div>
                  <div className="mt-4 text-sm font-semibold">{x.name}</div>
                  <div className="mt-1 text-xs text-white/50">
                    Verified Review ✓
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-white/60">
                Want to become our success story?
              </div>
              <Link
                href="/checkout"
                className="rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-6 py-3 text-center text-sm font-bold text-black hover:opacity-95 transition"
              >
                Start Learning Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
