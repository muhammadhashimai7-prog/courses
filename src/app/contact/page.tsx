"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";

const coursePricing: Record<
  string,
  { title: string; price: number; oldPrice?: number }
> = {
  "nextjs-masterclass": {
    title: "Next.js Masterclass (App Router)",
    price: 39,
    oldPrice: 79,
  },
  "ai-for-everyone": { title: "AI for Everyone", price: 29, oldPrice: 59 },
  "uiux-design-system": {
    title: "UI/UX Design System",
    price: 35,
    oldPrice: 70,
  },
  "freelancing-blueprint": {
    title: "Freelancing Blueprint",
    price: 25,
    oldPrice: 50,
  },
  "typescript-pro": { title: "TypeScript Pro", price: 34, oldPrice: 68 },
  "build-ai-apps": { title: "Build AI Apps", price: 44, oldPrice: 89 },
};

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
        </nav>

        <Link
          href="/"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
        >
          Back
        </Link>
      </div>
    </header>
  );
}

export default function CheckoutPage({
  searchParams,
}: {
  searchParams?: { course?: string };
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const selectedId = searchParams?.course ?? "";
  const selected = selectedId ? coursePricing[selectedId] : null;

  const isValid = useMemo(() => {
    if (name.trim().length < 2) return false;
    if (!email.includes("@") || !email.includes(".")) return false;
    return true;
  }, [name, email]);

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[95px]" />
          <div className="absolute top-24 right-[-140px] h-[520px] w-[520px] rounded-full bg-emerald-400/15 blur-[110px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div className="fadeUp">
              <div className="text-sm text-white/60">Checkout</div>
              <h1 className="mt-2 text-4xl font-extrabold md:text-5xl">
                Secure your{" "}
                <span className="shimmerText">premium learning</span>.
              </h1>

              <p className="mt-4 text-base text-white/75 md:text-lg">
                This is a frontend checkout UI demo. You can connect real
                payments later.
              </p>

              <div className="mt-7 grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold">Monthly Plan</div>
                  <div className="mt-2 text-4xl font-extrabold">$12</div>
                  <div className="mt-2 text-sm text-white/70">
                    Unlimited access to all premium courses.
                  </div>
                </div>

                <div className="rounded-3xl border border-indigo-500/35 bg-gradient-to-b from-indigo-500/20 to-white/5 p-6 shadow-[0_0_60px_rgba(99,102,241,0.2)]">
                  <div className="inline-flex rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 px-3 py-1 text-xs font-bold text-black">
                    Best Value
                  </div>
                  <div className="mt-3 text-sm font-semibold">Yearly Plan</div>
                  <div className="mt-2 text-4xl font-extrabold">$79</div>
                  <div className="mt-2 text-sm text-white/70">
                    Save 45% and get exclusive workshops.
                  </div>
                </div>
              </div>
            </div>

            <div className="fadeUp">
              <div className="rounded-[30px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7 shadow-[0_0_60px_rgba(99,102,241,0.14)]">
                <div className="text-lg font-bold">Order Summary</div>

                <div className="mt-4 rounded-3xl border border-white/10 bg-black/25 p-5">
                  <div className="text-xs text-white/60">Selected Course</div>

                  {selected ? (
                    <>
                      <div className="mt-2 text-sm font-semibold">
                        {selected.title}
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="text-2xl font-extrabold">
                          ${selected.price}
                        </div>
                        {selected.oldPrice && (
                          <div className="text-sm text-white/45 line-through">
                            ${selected.oldPrice}
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="mt-2 text-sm text-white/70">
                      No course selected. You can select a course from Home.
                    </div>
                  )}

                  <Link
                    href="/"
                    className="mt-4 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                  >
                    Browse Courses
                  </Link>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isValid) return;
                    alert("Payment UI Demo ✅ (No backend connected)");
                  }}
                  className="mt-6 grid gap-4"
                >
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/90 placeholder:text-white/35 outline-none focus:border-indigo-500/40"
                  />

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/90 placeholder:text-white/35 outline-none focus:border-indigo-500/40"
                  />

                  <button
                    disabled={!isValid}
                    className={`rounded-2xl px-6 py-3 text-sm font-bold transition ${
                      isValid
                        ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 text-black hover:opacity-95"
                        : "cursor-not-allowed border border-white/10 bg-white/5 text-white/40"
                    }`}
                  >
                    Pay Now (Demo)
                  </button>

                  <div className="text-xs text-white/45">
                    Payment gateway not connected. This is only a UI demo.
                  </div>
                </form>
              </div>

              <div className="mt-5 rounded-3xl border border-white/10 bg-black/20 p-5 text-sm text-white/70">
                Want real payments? I can connect Stripe later (but then package
                install required).
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
