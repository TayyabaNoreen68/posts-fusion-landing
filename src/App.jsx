import { useState } from "react";

export default function App() {
  const [theme, setTheme] = useState("light");
  const [openFaq, setOpenFaq] = useState(0);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const faqs = [
    {
      q: "What is Posts Fusion?",
      a: "Posts Fusion is an AI-powered digital growth platform designed to connect research, content creation, distribution, digital authority and engagement workflows in one workspace.",
    },
    {
      q: "Do I need a premium LinkedIn account for this to work?",
      a: "No, you can start with your existing LinkedIn account and connect your workflow as you scale.",
    },
    {
      q: "Can I edit the AI-generated posts before they are published?",
      a: "Yes, every generated post and visual can be reviewed, edited, and scheduled before going live.",
    },
    {
      q: "How does the Visual Intelligence Graph find leads?",
      a: "It maps engagement signals, mutual warm pathways, and buyer fit across your network to rank high-intent prospects.",
    },
    {
      q: "Is there a long-term contract?",
      a: "No long-term lock-in required — start with a free trial and manage your plan anytime.",
    },
  ];

  const reviews = [
    {
      initials: "MT",
      name: "Marcus T.",
      role: "B2B Consultant, London",
      quote:
        "I used to spend my entire Sunday planning the week's posts. Now Posts Fusion does it in 4 minutes. And my booking rate tripled in the first month.",
    },
    {
      initials: "PS",
      name: "Priya S.",
      role: "SaaS Founder, Singapore",
      quote:
        "The Visual Intelligence Graph is unlike anything I've seen. I can literally see which prospects to target before I even hit publish. It changed how I think about LinkedIn entirely.",
    },
    {
      initials: "DR",
      name: "Daniel R.",
      role: "Agency Director, Dubai",
      quote:
        "We went from 0 to 12 qualified appointments per week using the campaign flows. The ROI on this platform is insane — especially compared to what we were paying for ads.",
    },
  ];

  const isDark = theme === "dark";

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      id="top"
      className={
        isDark
          ? "min-h-screen bg-slate-950 text-slate-100"
          : "min-h-screen bg-[#fffdf7] text-slate-900"
      }
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur ${
          isDark
            ? "border-slate-800 bg-slate-950/90"
            : "border-amber-100/80 bg-white/95"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-base font-bold text-slate-950 shadow-sm">
              ⚡
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight">
                POSTS <span className="text-amber-500">FUSION</span>
              </div>
              <p className="text-[9px] tracking-[0.2em] text-slate-400">
                STRATEGY · GROWTH · RESULTS
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-amber-500">Home</a>
            <a href="#features" className="hover:text-amber-500">Features</a>
            <a href="#pricing" className="hover:text-amber-500">Pricing</a>
            <a href="#about" className="hover:text-amber-500">About Us</a>
            <a href="#contact" className="hover:text-amber-500">Contact Us</a>
          </nav>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 font-medium text-amber-900 hover:bg-amber-100"
            >
              {isDark ? "🌙 Dark" : "☀ Light"}
            </button>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="rounded-lg px-3 py-1.5 font-medium text-slate-700 hover:text-amber-600"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="rounded-lg bg-amber-400 px-3.5 py-1.5 font-semibold text-slate-950 hover:bg-amber-500"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="mx-auto max-w-5xl px-4 pt-14 pb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-[11px] font-semibold text-amber-800">
            ⚡ B2B CLIENT ACQUISITION ENGINE
          </span>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black uppercase tracking-tight text-slate-950 sm:text-5xl">
            STOP MANAGING MARKETING TOOL{" "}
            <span className="block text-amber-400">
              START BUILDING DIGITAL Revenue Machine
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
            Posts Fusion automates the entire B2B client acquisition journey from AI-generated content to booked appointments in 6 intelligent phases. No manual research. No guesswork. Just measurable results.
          </p>

          {/* Visual Intelligence Dark Card */}
          <div className="mx-auto mt-8 max-w-lg rounded-2xl border-2 border-slate-900 bg-[#050814] p-4 text-left text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-slate-950">
                  ⚡
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-white">Visual Intelligence</p>
                  <p className="text-[9px] text-slate-400">Scanning network...</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-500/40 bg-emerald-950/70 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                Leads: 23 ↑
              </span>
            </div>

            <div className="relative mt-4 flex h-56 items-center justify-center overflow-hidden rounded-xl border border-slate-800/80 bg-[#090d1f]">
              <div className="h-36 w-72 rounded-full border border-dashed border-slate-700/70" />
              <span className="absolute left-16 top-10 flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/70 bg-emerald-950/60 text-[10px] font-semibold text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.35)]">
                CEO
              </span>
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-rose-400/70 bg-rose-950/60 text-xs font-bold text-rose-200 shadow-[0_0_24px_rgba(244,63,94,0.45)]">
                You
              </span>
              <span className="absolute bottom-11 right-20 flex h-8 w-8 items-center justify-center rounded-full border border-indigo-400/70 bg-indigo-950/60 text-[10px] font-semibold text-indigo-300 shadow-[0_0_18px_rgba(99,102,241,0.35)]">
                VP
              </span>
            </div>

            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2.5">
              <p className="text-[10px] font-medium text-emerald-400">● Ready to Publish</p>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-4/5 rounded bg-slate-700" />
                <div className="h-1.5 w-3/5 rounded bg-slate-800" />
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="mt-7 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="rounded-full bg-amber-400 px-8 py-3 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500"
            >
              Start Free — 14 Days
            </button>
            <p className="mt-2.5 text-[11px] text-slate-500">
              ✓ No credit card required &nbsp;•&nbsp; ✓ Cancel anytime &nbsp;•&nbsp; ✓ 60s setup
            </p>
          </div>

          {/* Metrics Row */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 border-t border-slate-200/80 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-extrabold text-slate-950">90%</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                TIME SAVED IN CONTENT
              </p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-amber-500">14:1</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                LTV/CAC RATIO
              </p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-950">88%</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                GROSS MARGIN PER USER
              </p>
            </div>
          </div>
        </section>
  {/* Trust Strip */}
        <section className="border-y border-slate-100 bg-white py-8 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            TRUSTED ENGINEERING FOR AMBITIOUS TEAMS
          </p>
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-8 px-4 sm:gap-12">
            {/* NASTP */}
            <div className="flex items-center gap-2.5 text-slate-800">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-slate-50 text-emerald-600">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v18M5 18L19 6" />
                </svg>
              </span>
              <span className="text-xs font-bold tracking-wide">NASTP</span>
            </div>

            {/* NIC Rawalpindi */}
            <div className="flex items-center gap-2.5 text-slate-800">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-500">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.7 5.7L21 8.5l-4.5 4.3 1.1 6.2L12 16l-5.6 3 1.1-6.2L3 8.5l6.3-.8L12 2z" />
                </svg>
              </span>
              <div className="text-left leading-tight">
                <p className="text-sm font-extrabold text-indigo-950">NIC</p>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Rawalpindi
                </p>
              </div>
            </div>

            {/* Accelerate Punjab */}
            <div className="flex items-center gap-2.5 text-slate-800">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 17L19 7M19 7H9M19 7v10" />
                </svg>
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs font-extrabold text-emerald-700">Accelerate</p>
                <p className="text-[10px] font-semibold text-amber-600">Punjab</p>
              </div>
            </div>
          </div>
        </section>
        {/* Old Way vs Posts Fusion Way */}
        <section id="about" className="bg-white px-4 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
                Your digital growth is scattered. Your opportunities shouldn&apos;t be.{" "}
                <span className="block text-amber-500">Cold Leads into Clients?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500">
                You&apos;re spending hours writing posts, engaging in comments, and sending DMs, but your calendar remains empty. The old way of social selling is broken.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-6">
                <h3 className="text-sm font-bold text-rose-900">⊗ The Old Way</h3>
                <ul className="mt-4 space-y-3 text-xs text-slate-600">
                  <li>• Posting generic content that gets likes from peers, but zero messages from buyers.</li>
                  <li>• Staring at a blank screen trying to think of &ldquo;thought leadership&rdquo; topics.</li>
                  <li>• Sending cold DMs that get ignored or marked as spam.</li>
                  <li>• Wasting 15+ hours a week on social media with no measurable ROI.</li>
                </ul>
                <p className="mt-6 border-t border-rose-200/70 pt-3 text-[10px] font-bold uppercase tracking-wider text-rose-700">
                  RESULT: BURNOUT &amp; UNPREDICTABLE REVENUE
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-amber-50/50 p-6">
                <h3 className="text-sm font-bold text-slate-950">⚡ The Posts Fusion Way</h3>
                <ul className="mt-4 space-y-3 text-xs text-slate-700">
                  <li>✓ AI discovers viral trends in your exact niche automatically.</li>
                  <li>✓ Generate conversion-optimized posts and visuals in under 60 seconds.</li>
                  <li>✓ Visual Intelligence maps exactly which prospects are ready to buy.</li>
                  <li>✓ Automated campaign flows drive prospects directly to your calendar.</li>
                </ul>
                <p className="mt-6 border-t border-amber-200 pt-3 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  RESULT: PREDICTABLE RETAINERS &amp; INBOUND FLOW
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Powerful Features */}
        <section id="features" className="border-t border-slate-100 bg-white px-4 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
                Powerful Features to Supercharge{" "}
                <span className="text-amber-500">Your Client Acquisition</span>
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500">
                Engineered exclusively for agencies, solo consultants, and B2B advisors who demand consistent sales pipeline.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["⚡", "AI Profile Analysis", "We scrape and analyze your entire LinkedIn profile to build a custom LLM context window. Your generated content sounds exactly like you, not a robot."],
                ["🔍", "Trend Radar", "Never miss a conversation. Our AI monitors your industry's news feeds and surfaces the highest-engagement topics ranked by viral potential."],
                ["⏱", "60-Second Content Studio", "Select a topic and generate a conversion-optimized post with strategic hashtags and custom AI-generated visuals in under a minute."],
                ["📅", "Strategic Campaign Flows", "Random posting yields random results. Posts Fusion organizes your content into proven sequences (Awareness → Authority → Action) timed perfectly."],
                ["✅", "Automated Booking", "Turn comments into calendar bookings. Track every interaction and guide prospects smoothly through direct message conversion flows."],
                ["📈", "Dynamic Algorithm Reach", "Built according to the newest LinkedIn algorithmic shifts. Posts are structured to trigger 3x comment depth and maximum 2nd-degree feed distribution."],
              ].map(([icon, title, desc]) => (
                <div key={title} className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-sm text-amber-600">
                    {icon}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-slate-950">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Monitor Engagement & Prospects */}
        <section className="border-t border-slate-100 bg-[#fffdf7] px-4 py-16 text-center">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Monitor Engagement &amp; Prospects
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
              Stop guessing who is reading your content. The Visual Intelligence Graph maps your network to identify which decision-makers are most likely to engage and buy.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200/90 bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">INTENT SCORING</p>
                <h3 className="mt-1 text-sm font-bold text-slate-950">High-Intent Executives</h3>
                <p className="mt-1 text-[11px] text-slate-500">See exactly who is relevant to your post topic before and after you publish.</p>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">WARM PATHWAYS</p>
                <h3 className="mt-1 text-sm font-bold text-slate-950">Connection Pathways</h3>
                <p className="mt-1 text-[11px] text-slate-500">Find the warmest route to a prospect through mutual contacts and mutual engagements.</p>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">CONVERSION RADAR</p>
                <h3 className="mt-1 text-sm font-bold text-slate-950">Priority Ranking</h3>
                <p className="mt-1 text-[11px] text-slate-500">Leads are color-coded by conversion probability (Hot, Warm, Cold) for rapid follow-up.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-500"
            >
              See Your Lead Map →
            </button>
          </div>
        </section>

        {/* Your whole client acquisition operation. In one screen. */}
        <section className="border-t border-slate-100 bg-white px-4 py-16 text-center">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Your whole client acquisition{" "}
              <span className="text-amber-500">operation. In one screen.</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
              Find leads, create engaging content, and turn your social media presence into new client opportunities. Manage your content and streamline your client acquisition workflow all in one place.
            </p>

            <div className="mt-9 rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-md md:p-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <aside className="flex flex-col justify-between border-b border-slate-100 pb-4 md:col-span-3 md:border-b-0 md:border-r md:border-slate-200/70 md:pb-0 md:pr-5">
                  <div>
                    <p className="text-sm font-extrabold tracking-tight text-slate-950">
                      POSTS <span className="text-amber-500">FUSION</span>
                    </p>
                    <p className="text-[9px] tracking-[0.18em] text-slate-400">
                      STRATEGY · GROWTH · RESULTS
                    </p>
                    <ul className="mt-5 space-y-1.5 text-xs">
                      <li className="rounded-xl bg-amber-400 px-3.5 py-2.5 font-semibold text-slate-950 shadow-2xs">
                        Dashboard
                      </li>
                      <li className="px-3.5 py-2 text-slate-500">Trending Topics</li>
                      <li className="px-3.5 py-2 text-slate-500">Content Studio</li>
                      <li className="px-3.5 py-2 text-slate-500">Content Calendar</li>
                      <li className="px-3.5 py-2 text-slate-500">Recent Activity</li>
                    </ul>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-3.5 text-[11px]">
                    <span className="font-medium text-slate-700">Hello Adam</span>
                    <span className="text-slate-400">Sign Out</span>
                  </div>
                </aside>

                <div className="space-y-4 md:col-span-9">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-950">Dashboard</h3>
                      <p className="text-[11px] text-slate-400">Overview of your content engine</p>
                    </div>
                    <span className="rounded-lg border border-amber-300 bg-amber-50/70 px-3 py-1 text-[11px] font-medium text-amber-800">
                      last 30 days ⌄
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    {[
                      {
                        label: "TOTAL POSTS",
                        value: "124",
                        sub: "+12% from last period",
                        subClass: "text-emerald-600",
                        icon: "📄",
                        spark: "M2 16 L14 11 L26 13 L42 5 L58 3",
                      },
                      {
                        label: "PENDING POSTS",
                        value: "8",
                        sub: "Needs review",
                        subClass: "text-slate-400",
                        icon: "🕒",
                        spark: "M2 6 L18 6 L30 11 L44 9 L58 11",
                      },
                      {
                        label: "TRENDING TOPICS",
                        value: "42",
                        sub: "Tracked across platforms",
                        subClass: "text-slate-400",
                        icon: "📈",
                        spark: "M2 17 L16 12 L28 13 L44 6 L58 3",
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-amber-300/90 bg-white p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-xs">
                            {stat.icon}
                          </span>
                          <svg className="h-5 w-16 text-amber-400" viewBox="0 0 60 20" fill="none">
                            <path d={stat.spark} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        <p className="mt-3 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </p>
                        <p className="mt-0.5 text-2xl font-extrabold text-slate-950">
                          {stat.value}
                        </p>
                        <p className={`mt-1 text-[10px] ${stat.subClass}`}>{stat.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="rounded-2xl border border-amber-300/90 bg-white p-4 md:col-span-8">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-950">Trending topics</p>
                        <span className="rounded-md border border-slate-200 px-2.5 py-1 text-[10px] text-slate-400">
                          Search trends...
                        </span>
                      </div>
                      <div className="mt-3.5 space-y-2 text-[11px]">
                        <div className="flex items-center justify-between rounded-xl bg-amber-400 px-3.5 py-2.5 font-semibold text-slate-950">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-600">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-slate-600">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-amber-300/90 bg-white p-4 md:col-span-4">
                      <div>
                        <p className="text-xs font-bold text-slate-950">Quick actions</p>
                        <div className="mt-3.5 space-y-2 text-[11px]">
                          <div className="flex items-center gap-2 rounded-xl bg-amber-400 px-3.5 py-2.5 font-semibold text-slate-950">
                            <span>+</span>
                            <span>Create new post</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-xl border border-amber-300 px-3.5 py-2.5 font-medium text-slate-700">
                            <span>📅</span>
                            <span>Content calendar</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-5">
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Weekly goal</span>
                          <span>17/25</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100">
                          <div className="h-1.5 w-[68%] rounded-full bg-amber-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-slate-100 bg-[#fffdf7] px-4 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
                Simple Pricing, Extraordinary Returns
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Start free for 7 days. No credit card required. Cancel anytime.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold text-slate-950">Starter</h3>
                <p className="mt-2 text-3xl font-extrabold text-slate-950">
                  $10 <span className="text-xs font-normal text-slate-400">/mo</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
                  <li>✓ 50 posts / month</li>
                  <li>✓ 100 leads / month</li>
                  <li>✓ 2 accounts</li>
                  <li>✓ Basic trends &amp; scheduler</li>
                </ul>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="mt-7 w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Start Free
                </button>
              </div>

              <div className="relative rounded-2xl border-2 border-amber-400 bg-white p-6 shadow-md">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-bold text-slate-950">
                  ★ POPULAR
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-950">Pro Growth</h3>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                    Most Value
                  </span>
                </div>
                <p className="mt-2 text-3xl font-extrabold text-slate-950">
                  $50 <span className="text-xs font-normal text-slate-400">/mo</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
                  <li>✓ 250 posts / month</li>
                  <li>✓ 500 leads / month</li>
                  <li>✓ 5 LinkedIn accounts</li>
                  <li>✓ Full Campaign Flows</li>
                  <li>✓ Visual Intelligence Graph</li>
                  <li>✓ Priority DM Assistant</li>
                </ul>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="mt-7 w-full rounded-lg bg-amber-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-500"
                >
                  Start Free 7-Days Trial
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold text-slate-950">Agency</h3>
                <p className="mt-2 text-3xl font-extrabold text-slate-950">
                  $99 <span className="text-xs font-normal text-slate-400">/mo</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
                  <li>✓ Unlimited posts</li>
                  <li>✓ 2,000 leads / month</li>
                  <li>✓ White label dashboard</li>
                  <li>✓ API access &amp; webhooks</li>
                  <li>✓ Dedicated success manager</li>
                </ul>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="mt-7 w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Start Free
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-slate-100 bg-white px-4 py-16">
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
              ★ REVIEWS
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
              What Revenue Operators Are Saying
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500">
              Discover how consultants, founders, and agency owners turn daily LinkedIn activity into high-value B2B client contracts.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 text-left md:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs"
                >
                  <div>
                    <p className="text-xs tracking-wider text-amber-400">★★★★★</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-900">
                      {review.initials}
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-slate-950">{review.name}</p>
                      <p className="text-[10px] text-slate-400">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-slate-100 bg-[#fffdf7] px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Everything you need to know about Posts Fusion.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-xl border bg-white transition ${
                      isOpen ? "border-amber-400 shadow-2xs" : "border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs font-bold text-slate-950"
                    >
                      <span>{item.q}</span>
                      <span className="text-amber-500">{isOpen ? "⌃" : "⌄"}</span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-amber-100 px-5 pb-4 pt-3 text-xs leading-relaxed text-slate-600">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 text-xs md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-sm font-extrabold tracking-tight text-slate-950">
              POSTS <span className="text-amber-500">FUSION</span>
            </div>
            <p className="text-[9px] tracking-[0.2em] text-slate-400">
              STRATEGY · GROWTH · RESULTS
            </p>
            <p className="mt-3 max-w-xs leading-relaxed text-slate-500">
              AI-powered B2B client acquisition &amp; content intelligence engine engineered for founders, consultants, and agencies.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">
              PRODUCT
            </p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li><a href="#home" className="hover:text-amber-500">How it works</a></li>
              <li><a href="#features" className="hover:text-amber-500">Features</a></li>
              <li><a href="#about" className="hover:text-amber-500">Prospects</a></li>
              <li><a href="#pricing" className="hover:text-amber-500">Affiliate Page</a></li>
              <li><a href="#pricing" className="hover:text-amber-500">Pricing</a></li>
              <li><a href="#faq" className="hover:text-amber-500">FAQs</a></li>
              <li><a href="#top" onClick={scrollToTop} className="hover:text-amber-500">Blog</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">
              CONTACT US
            </p>
            <div className="mt-3 space-y-2.5 text-slate-600">
              <div>
                <p className="text-[10px] text-slate-400">Our Email</p>
                <a href="mailto:info@postsfusion.com" className="hover:text-amber-500">
                  info@postsfusion.com
                </a>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Our Phone</p>
                <a href="tel:+923249502362" className="hover:text-amber-500">
                  +923249502362
                </a>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Address</p>
                <p>Accelerated Punjab</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">
              LEGAL
            </p>
            <ul className="mt-3 space-y-2 whitespace-nowrap text-slate-500">
              <li><a href="#top" className="hover:text-amber-500">Terms of Service</a></li>
              <li><a href="#top" className="hover:text-amber-500">Privacy Policy</a></li>
              <li><a href="#top" className="hover:text-amber-500">Refund Policy</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">
              FOLLOW
            </p>
            <div className="mt-3 flex items-center gap-2">
              {/* Instagram */}
              <a
                href="#top"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:border-amber-400 hover:text-amber-500"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#top"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:border-amber-400 hover:text-amber-500"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              {/* X */}
              <a
                href="#top"
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:border-amber-400 hover:text-amber-500"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
              Join our growing community of B2B networkers.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl border-t border-slate-200/80 px-4 py-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <p>© 2026 Posts Fusion. All rights reserved.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-medium text-slate-600 hover:text-amber-500"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">Start Free — 14 Days</h3>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              No credit card required. Connect your account and launch your first workflow.
            </p>
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              className="mt-5 w-full rounded-lg bg-amber-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-500"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}