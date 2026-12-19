import { useState } from 'react'

const faqs = [
  {
    q: 'How does the AI learn from my specific industry voice?',
    a: 'Posts Fusion scans your entire LinkedIn profile, past posts, and selected persona settings during onboarding. It builds a custom LLM context window specifically for you, ensuring the tone matches your professional brand perfectly.',
  },
  {
    q: 'Do I need a premium LinkedIn account for this to work?',
    a: 'No, you can start with a standard LinkedIn account and connect your workflow smoothly.',
  },
  {
    q: 'Can I edit the AI-generated posts before they are published?',
    a: 'Yes, every post can be reviewed, edited, or scheduled before going live.',
  },
  {
    q: 'How does the Visual Intelligence Graph find leads?',
    a: 'It maps engagement signals and connection paths to highlight high-intent decision-makers.',
  },
  {
    q: 'Is there a long-term contract?',
    a: 'No long-term lock-in; you can manage or cancel your plan anytime.',
  },
]

export default function App() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-amber-400 text-slate-950 font-bold flex items-center justify-center">
              ⚡
            </span>
            <div>
              <p className="text-sm font-bold leading-none">POSTS FUSION</p>
              <p className="text-[10px] tracking-wider text-slate-500">
                STRATEGY · GROWTH · RESULTS
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
            <a href="#top" className="hover:text-slate-900">Home</a>
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#reviews" className="hover:text-slate-900">About Us</a>
            <a href="#footer" className="hover:text-slate-900">Contact Us</a>
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              ☀ Light
            </span>
            <button className="px-3 py-1.5 text-slate-700 hover:text-slate-950">
              Sign In
            </button>
            <button className="px-4 py-1.5 rounded-md bg-amber-400 text-slate-950 font-semibold hover:bg-amber-500">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-5">
          ⚡ B2B CLIENT ACQUISITION ENGINE
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Turn Your LinkedIn into A{' '}
          <span className="text-amber-500">Revenue Machine</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-slate-600 text-base md:text-lg">
          Posts Fusion automates the entire B2B client acquisition journey from
          AI-generated content to booked appointments in 6 intelligent phases.
          No manual research. No guesswork. Just measurable results.
        </p>

        <div className="mt-10 rounded-2xl bg-slate-950 text-white p-6 md:p-8 max-w-3xl mx-auto border border-slate-800 shadow-lg text-left">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-6">
            <span>⚡ Visual Intelligence — Scanning network...</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700">
              Leads: 23 ↑
            </span>
          </div>
          <div className="h-44 rounded-xl bg-slate-900/80 flex items-center justify-center gap-10">
            <span className="w-11 h-11 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs flex items-center justify-center">
              CEO
            </span>
            <span className="w-14 h-14 rounded-full bg-rose-500/20 border border-rose-400 text-rose-200 font-semibold text-sm flex items-center justify-center">
              You
            </span>
            <span className="w-11 h-11 rounded-full bg-indigo-500/20 border border-indigo-400 text-indigo-300 text-xs flex items-center justify-center">
              VP
            </span>
          </div>
          <p className="mt-4 text-xs text-emerald-400">● Ready to Publish</p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-slate-200 py-8">
          <div>
            <p className="text-3xl font-extrabold">90%</p>
            <p className="text-xs text-slate-500 mt-1">TIME SAVED IN CONTENT</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-amber-500">14:1</p>
            <p className="text-xs text-slate-500 mt-1">LTV/CAC RATIO</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold">88%</p>
            <p className="text-xs text-slate-500 mt-1">GROSS MARGIN PER USER</p>
          </div>
        </div>
      </section>

      {/* Old Way vs Posts Fusion Way */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold">
            Freelancer Struggling to turn{' '}
            <span className="text-amber-500">Cold Leads into Clients?</span>
          </h2>
          <p className="text-slate-600 mt-3 text-sm">
            You&apos;re spending hours writing posts, engaging in comments, and
            sending DMs, but your calendar remains empty. The old way of social
            selling is broken.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-6">
            <h3 className="font-bold text-rose-700 mb-4">The Old Way</h3>
            <ul className="space-y-3 text-sm text-slate-700">
              <li>• Posting generic content that gets zero buyer messages.</li>
              <li>• Staring at a blank screen trying to think of topics.</li>
              <li>• Sending cold DMs that get ignored or marked as spam.</li>
              <li>• Wasting 15+ hours a week with no measurable ROI.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-6">
            <h3 className="font-bold text-amber-700 mb-4">The Posts Fusion Way</h3>
            <ul className="space-y-3 text-sm text-slate-700">
              <li>• AI discovers viral trends in your niche automatically.</li>
              <li>• Generate conversion-optimized posts in under 60 seconds.</li>
              <li>• Visual Intelligence maps prospects ready to buy.</li>
              <li>• Automated campaign flows drive prospects to your calendar.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold">
              Powerful Features to Supercharge{' '}
              <span className="text-amber-600">Your Client Acquisition</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ['AI Profile Analysis', 'We scrape and analyze your LinkedIn profile to build a custom LLM context window.'],
              ['Trend Radar', 'Monitors industry feeds and surfaces high-engagement topics ranked by viral potential.'],
              ['60-Second Content Studio', 'Generate conversion-optimized posts and custom visuals in under a minute.'],
              ['Strategic Campaign Flows', 'Organizes content into Awareness → Authority → Action sequences.'],
              ['Automated Booking', 'Turn comments into calendar bookings with direct conversion flows.'],
              ['Dynamic Algorithm Reach', 'Structured to trigger 3x comment depth and 2nd-degree feed distribution.'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-white border border-slate-200 p-6">
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Simple Pricing, Extraordinary Returns
        </h2>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {[
            { name: 'Starter', price: '$49', items: ['50 posts / month', '100 leads / month', '2 accounts', 'Basic trends & scheduler'] },
            { name: 'Pro Growth', price: '$149', featured: true, items: ['250 posts / month', '500 leads / month', '5 LinkedIn accounts', 'Full Campaign Flows', 'Visual Intelligence Graph', 'Priority DM Assistant'] },
            { name: 'Agency', price: '$499', items: ['Unlimited posts', '2,000 leads / month', 'White label dashboard', 'API access & webhooks', 'Dedicated success manager'] },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 bg-white ${
                plan.featured
                  ? 'border-2 border-amber-400 shadow-md'
                  : 'border border-slate-200'
              }`}
            >
              {plan.featured && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950 mb-3">
                  ★ POPULAR
                </span>
              )}
              <h3 className="font-bold text-lg">{plan.name}</h3>
              <p className="text-4xl font-extrabold mt-2">
                {plan.price} <span className="text-sm font-normal text-slate-500">/mo</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-600">
                {plan.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full py-2.5 rounded-full text-sm font-semibold ${
                  plan.featured
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                {plan.featured ? 'Start Free 7-Days Trial' : 'Start Free'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-slate-50 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            What Revenue Operators Are Saying
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ['MT', 'Marcus T.', 'B2B Consultant, London', 'I used to spend my entire Sunday planning posts. Now Posts Fusion does it in 4 minutes. Booking rate tripled in the first month.'],
              ['PS', 'Priya S.', 'SaaS Founder, Singapore', 'The Visual Intelligence Graph is unlike anything I have seen. It changed how I think about LinkedIn entirely.'],
              ['DR', 'Daniel R.', 'Agency Director, Dubai', 'We went from 0 to 12 qualified appointments per week using the campaign flows. The ROI is insane.'],
            ].map(([init, name, role, quote]) => (
              <div key={name} className="rounded-xl bg-white border border-slate-200 p-6">
                <p className="text-amber-400 text-sm mb-3">★★★★★</p>
                <p className="text-sm text-slate-700 mb-5">&ldquo;{quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center">
                    {init}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{name}</p>
                    <p className="text-xs text-slate-500">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <div key={item.q} className="rounded-xl border border-slate-200 bg-white">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 text-left font-semibold text-sm flex justify-between items-center"
              >
                <span>{item.q}</span>
                <span>{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <p className="px-5 pb-4 text-sm text-slate-600">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="border-t border-slate-200 bg-white py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="font-bold text-base">POSTS FUSION</p>
            <p className="text-slate-500 mt-2">
              AI-powered B2B client acquisition &amp; content intelligence engine.
            </p>
          </div>
          <div>
            <p className="font-semibold mb-2">PRODUCT</p>
            <ul className="space-y-1 text-slate-600">
              <li>How it works</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>FAQs</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">CONTACT US</p>
            <p className="text-slate-600">info@postsfusion.com</p>
            <p className="text-slate-600">+923249502362</p>
            <p className="text-slate-600">Accelerated Punjab</p>
          </div>
          <div>
            <p className="font-semibold mb-2">LEGAL</p>
            <ul className="space-y-1 text-slate-600">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}