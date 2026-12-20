export default function App() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* 1. Monitor Engagement & Prospects */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900">
          Monitor Engagement &amp; Prospects
        </h2>
        <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
          Stop guessing who is reading your content. The Visual Intelligence Graph maps your network to identify which decision-makers are most likely to engage and buy.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">Intent Scoring</p>
            <h3 className="mt-1 font-semibold text-slate-900">High-Intent Executives</h3>
            <p className="mt-1 text-sm text-slate-600">See exactly who is relevant to your deal size, timing, and offer you publish.</p>
          </div>
          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">Warm Pathways</p>
            <h3 className="mt-1 font-semibold text-slate-900">Connection Pathways</h3>
            <p className="mt-1 text-sm text-slate-600">Find the fastest route to a prospect through mutual warmers and prior engagements.</p>
          </div>
          <div className="border border-slate-200 rounded-xl p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">Conversion Ranking</p>
            <h3 className="mt-1 font-semibold text-slate-900">Priority Ranking</h3>
            <p className="mt-1 text-sm text-slate-600">Leads are auto-ranked by conversion probability, recency, and deal fit.</p>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-500"
        >
          See Your Lead Map
        </button>
      </section>

      {/* 2. Your whole client acquisition operation. In one screen. */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900">
          Your whole client acquisition operation. In one screen.
        </h2>
        <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
          Find leads, create engaging content, and turn your social media presence into new client opportunities. Manage your content and streamline your client acquisition workflow all in one place.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-slate-200 pb-4 md:pb-0 md:pr-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-500">Posts Fusion</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="rounded-lg bg-amber-50 px-3 py-2 font-medium text-slate-900">Dashboard</li>
                <li className="px-3 py-2 text-slate-600">Trending Topics</li>
                <li className="px-3 py-2 text-slate-600">Content Studio</li>
                <li className="px-3 py-2 text-slate-600">Content Calendar</li>
                <li className="px-3 py-2 text-slate-600">Recent Activity</li>
              </ul>
            </aside>

            <div className="md:col-span-9 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Dashboard</h3>
                <span className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600">Last 30 days</span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">Total Posts</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">124</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">Inbound Leads</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">8</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">Warm Replies</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">42</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-slate-900">Trending topics</p>
                  <div className="mt-3 space-y-2 text-xs text-slate-700">
                    <div className="rounded-lg bg-amber-50 px-3 py-2">AI B2B sales automation</div>
                    <div className="rounded-lg bg-slate-50 px-3 py-2">Founder-led LinkedIn outbound</div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-slate-900">Quick actions</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-semibold text-slate-900">+ Create new post</span>
                    <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-700">Content calendar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}