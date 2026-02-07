"use client";

import Link from "next/link";
import React, { useMemo } from "react";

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

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 p-[1px]">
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

        <nav className="hidden items-center gap-7 md:flex">
          <Link href="/" className="text-sm text-white/80 hover:text-white transition">
            Home
          </Link>
          <Link href="/about" className="text-sm text-white/80 hover:text-white transition">
            About
          </Link>
          <Link href="/contact" className="text-sm text-white/80 hover:text-white transition">
            Contact
          </Link>
          <Link href="/checkout" className="text-sm text-white/80 hover:text-white transition">
            Pricing
          </Link>
        </nav>

        <Link
          href="/checkout"
          className="rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-4 py-2 text-sm font-semibold text-black hover:opacity-95 transition"
        >
          Enroll
        </Link>
      </div>
    </header>
  );
}

export default function CourseDetail({
  params,
}: {
  params: { id: string };
}) {
  const course = useMemo(
    () => coursesData.find((c) => c.id === params.id),
    [params.id]
  );

  if (!course) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-2xl font-extrabold">Course not found</div>
            <p className="mt-2 text-white/70">
              This course does not exist. Go back to home and select a course.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-6 py-3 text-sm font-bold text-black"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const syllabus = [
    "Introduction & Roadmap",
    "Setup + Project Structure",
    "Core Concepts (Clean + Practical)",
    "Real UI Components (Premium)",
    "Project Build (Step-by-step)",
    "Deployment + Portfolio Tips",
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[95px]" />
          <div className="absolute bottom-[-140px] left-[-120px] h-[560px] w-[560px] rounded-full bg-purple-500/20 blur-[110px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div className="fadeUp">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">
                  {course.category}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">
                  {course.level}
                </span>
                <span className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-3 py-1 text-xs font-semibold text-black">
                  {course.tag}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
                {course.title}
              </h1>

              <p className="mt-4 text-base text-white/75 md:text-lg">
                {course.short}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { k: "Duration", v: course.duration },
                  { k: "Lessons", v: `${course.lessons}` },
                  { k: "Rating", v: `${course.rating}★` },
                  { k: "Students", v: course.students.toLocaleString() },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="text-xs text-white/60">{x.k}</div>
                    <div className="mt-1 text-sm font-semibold">{x.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/checkout?course=${encodeURIComponent(course.id)}`}
                  className="rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-6 py-3 text-center text-sm font-bold text-black hover:opacity-95 transition"
                >
                  Enroll Now — ${course.price}
                </Link>

                <Link
                  href="/"
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                >
                  Back to Home
                </Link>
              </div>
            </div>

            <div className="fadeUp">
              <div className="rounded-[30px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7 shadow-[0_0_60px_rgba(99,102,241,0.14)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-bold">Course Syllabus</div>
                    <div className="mt-1 text-sm text-white/60">
                      What you will learn inside
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/25 px-3 py-2 text-xs text-white/70">
                    Premium
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {syllabus.map((x, i) => (
                    <div
                      key={x}
                      className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/80"
                    >
                      <span className="text-white/50">0{i + 1}.</span>{" "}
                      <span className="font-semibold">{x}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-black/25 p-5">
                  <div className="text-sm font-semibold">
                    Certificate Included ✓
                  </div>
                  <p className="mt-2 text-sm text-white/70">
                    Complete the course and receive a verified certificate you
                    can add to your portfolio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
