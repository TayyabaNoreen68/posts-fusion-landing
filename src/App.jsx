import { useState } from "react";

export default function App() {
  const [theme, setTheme] = useState("light");
  const [openFaq, setOpenFaq] = useState(0);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const faqs = [
    {
      q: "How does the AI learn from my specific industry voice?",
      a: "Posts Fusion scans your entire LinkedIn profile, past posts, and selected persona settings during onboarding. It builds a custom LLM context window specifically for you, ensuring the tone matches your professional brand perfectly.",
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

  const isDark = theme === "dark";

  return (
    <div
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

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Turn Your LinkedIn into A{" "}
            <span className="text-amber-400">Revenue Machine</span>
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

            <div className="relative mt-4 flex h-56 items-center justify-center rounded-xl border border-slate-800/80 bg-[#090d1f] overflow-hidden">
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
              Start Free — 7 Days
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
        <section className="border-y border-slate-100 bg-white py-6 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            TRUSTED ENGINEERING FOR AMBITIOUS TEAMS
          </p>
          <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-10 px-4 text-xs font-bold text-slate-700">
            <span className="rounded-md border border-slate-200 px-3 py-1.5">NIC Rawalpindi</span>
            <span className="rounded-md border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800">
              Accelerate Punjab
            </span>
          </div>
        </section>

        {/* Old Way vs Posts Fusion Way */}
        <section id="about" className="bg-white py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
                Freelancer Struggling to turn{" "}
                <span className="text-amber-500">Cold Leads into Clients?</span>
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
        <section id="features" className="border-t border-slate-100 bg-white py-16 px-4">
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
        <section className="border-t border-slate-100 bg-[#fffdf7] py-16 px-4 text-center">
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
        <section className="border-t border-slate-100 bg-white py-16 px-4 text-center">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Your whole client acquisition{" "}
              <span className="text-amber-500">operation. In one screen.</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
              Find leads, create engaging content, and turn your social media presence into new client opportunities. Manage your content and streamline your client acquisition workflow all in one place.
            </p>

            <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-lg md:p-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <aside className="flex flex-col justify-between border-b border-slate-100 pb-4 md:col-span-3 md:border-b-0 md:border-r md:pb-0 md:pr-4">
                  <div>
                    <p className="text-xs font-extrabold text-slate-950">
                      POSTS <span className="text-amber-500">FUSION</span>
                    </p>
                    <p className="text-[8px] tracking-[0.18em] text-slate-400">
                      STRATEGY · GROWTH · RESULTS
                    </p>
                    <ul className="mt-5 space-y-1.5 text-xs">
                      <li className="rounded-lg bg-amber-400 px-3 py-2 font-semibold text-slate-950">Dashboard</li>
                      <li className="px-3 py-2 text-slate-500">Trending Topics</li>
                      <li className="px-3 py-2 text-slate-500">Content Studio</li>
                      <li className="px-3 py-2 text-slate-500">Content Calendar</li>
                      <li className="px-3 py-2 text-slate-500">Recent Activity</li>
                    </ul>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px]">
                    <span className="font-medium text-slate-700">Hello Adam</span>
                    <span className="text-slate-400">Sign Out</span>
                  </div>
                </aside>

                <div className="space-y-4 md:col-span-9">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-950">Dashboard</h3>
                      <p className="text-[10px] text-slate-400">Overview of your content engine</p>
                    </div>
                    <span className="rounded-lg border border-amber-300 bg-amber-50/60 px-2.5 py-1 text-[10px] font-medium text-amber-800">
                      last 30 days ⌄
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-amber-300/80 bg-white p-3.5">
                      <p className="text-[9px] font-semibold uppercase text-slate-400">TOTAL POSTS</p>
                      <p className="mt-1 text-xl font-extrabold text-slate-950">124</p>
                      <p className="mt-1 text-[9px] text-emerald-600">+12% from last period</p>
                    </div>
                    <div className="rounded-xl border border-amber-300/80 bg-white p-3.5">
                      <p className="text-[9px] font-semibold uppercase text-slate-400">PENDING POSTS</p>
                      <p className="mt-1 text-xl font-extrabold text-slate-950">8</p>
                      <p className="mt-1 text-[9px] text-slate-400">Needs review</p>
                    </div>
                    <div className="rounded-xl border border-amber-300/80 bg-white p-3.5">
                      <p className="text-[9px] font-semibold uppercase text-slate-400">TRENDING TOPICS</p>
                      <p className="mt-1 text-xl font-extrabold text-slate-950">42</p>
                      <p className="mt-1 text-[9px] text-slate-400">Tracked across platforms</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="rounded-xl border border-amber-300/80 bg-white p-4 md:col-span-8">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900">Trending topics</p>
                        <span className="rounded border border-slate-200 px-2 py-0.5 text-[9px] text-slate-400">
                          Search trends...
                        </span>
                      </div>
                      <div className="mt-3 space-y-2 text-[10px]">
                        <div className="flex items-center justify-between rounded-lg bg-amber-400 px-3 py-2 font-semibold text-slate-950">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-slate-600">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-slate-600">
                          <span>AI in B2B sales automation</span>
                          <span>LinkedIn Oct 21 ›</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-amber-300/80 bg-white p-4 md:col-span-4">
                      <div>
                        <p className="text-xs font-bold text-slate-900">Quick actions</p>
                        <div className="mt-3 space-y-2 text-[10px]">
                          <div className="rounded-lg bg-amber-400 px-3 py-2 font-semibold text-slate-950">
                            + Create new post
                          </div>
                          <div className="rounded-lg border border-amber-300 px-3 py-2 font-medium text-slate-700">
                            Content calendar
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>Weekly goal</span>
                          <span>17/25</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                          <div className="h-1.5 w-2/3 rounded-full bg-amber-400" />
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
        <section id="pricing" className="border-t border-slate-100 bg-[#fffdf7] py-16 px-4">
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
                  $49 <span className="text-xs font-normal text-slate-400">/mo</span>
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
                  $149 <span className="text-xs font-normal text-slate-400">/mo</span>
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
                  $499 <span className="text-xs font-normal text-slate-400">/mo</span>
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

        {/* Testimonials */}
        <section className="border-t border-slate-100 bg-white py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                ★ REVIEWS
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
                What Revenue Operators Are Saying
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Discover how consultants, founders, and agency owners turn daily LinkedIn activity into high-value B2B client contracts.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                ["MT", "Marcus T.", "B2B Consultant, London", "I used to spend my entire Sunday planning the week's posts. Now Posts Fusion does it in 4 minutes. And my booking rate tripled in the first month."],
                ["PS", "Priya S.", "SaaS Founder, Singapore", "The Visual Intelligence Graph is unlike anything I've seen. I can literally see which prospects to target before I even hit publish. It changed how I think about LinkedIn entirely."],
                ["DR", "Daniel R.", "Agency Director, Dubai", "We went from 0 to 12 qualified appointments per week using the campaign flows. The ROI on this platform is insane — especially compared to what we were paying for ads."],
              ].map(([initials, name, role, quote]) => (
                <div key={name} className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6">
                  <div>
                    <p className="text-xs text-amber-400">★★★★★</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">&ldquo;{quote}&rdquo;</p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-900">
                      {initials}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-950">{name}</p>
                      <p className="text-[10px] text-slate-400">{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-100 bg-[#fffdf7] py-16 px-4">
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
                    className={`rounded-xl border bg-white ${
                      isOpen ? "border-amber-300" : "border-slate-200/90"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-xs font-bold text-slate-950"
                    >
                      <span>{item.q}</span>
                      <span className="ml-4 text-amber-500">{isOpen ? "⌃" : "⌄"}</span>
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-4 text-xs leading-relaxed text-slate-500">
                        {item.a}
                      </p>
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
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-12 text-xs md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="font-extrabold text-slate-950">
              POSTS <span className="text-amber-500">FUSION</span>
            </p>
            <p className="text-[9px] tracking-[0.18em] text-slate-400">
              STRATEGY · GROWTH · RESULTS
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">PRODUCT</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li><a href="#home" className="hover:text-amber-600">How it works</a></li>
              <li><a href="#features" className="hover:text-amber-600">Features</a></li>
              <li><a href="#pricing" className="hover:text-amber-600">Pricing</a></li>
              <li><a href="#contact" className="hover:text-amber-600">FAQs</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">CONTACT US</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li>Our email</li>
              <li>+923249502362</li>
              <li>Accelerated Punjab</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-950">LEGAL &amp; FOLLOW</p>
            <ul className="mt-3 space-y-2 text-slate-500">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
            </ul>
            <div className="mt-3 flex gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-[10px] text-slate-600">IG</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-[10px] text-slate-600">in</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-[10px] text-slate-600">X</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Get started for free modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center"
          onClick={() => setAuthModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-t-2xl bg-white p-6 text-center text-slate-900 shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />
            <h3 className="text-xl font-bold">Get started for free</h3>
            <div className="mt-5 space-y-3">
              <button
                type="button"
                className="w-full rounded-lg bg-sky-500 py-3 text-sm font-semibold text-white hover:bg-sky-600"
              >
                Continue with email
              </button>
              <button
                type="button"
                className="w-full rounded-lg border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <span className="mr-2 font-bold text-rose-500">G</span>
                Continue with Google
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              className="mt-4 text-xs text-slate-500 hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}