export default function ImmigrationDashboardMockup() {
  const updates = [
    {
      title: "USCIS updates processing times for I-485 employment-based filings",
      impact: "EB green card applicants",
      urgency: "High\([uscis.gov](https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations?utm_source=chatgpt.com))ng times changed at several field offices. Check whether your office moved up or down this month.",
    },
    {
      title: "H-1B cap season update and filing reminders",
      impact: "H-1B workers and employers",
      urgency: "Medium",
      date: "Apr 10, 2026",
      summary: "Latest official update with filing-window reminders and petition handling notes.",
    },
    {
      title: "Naturalization applicants: N-400 trend snapshot refreshed",
      impact: "Citizenship applicants",
      urgency: "Low",
      date: "Apr 9, 2026",
      summary: "See how your local field office compares with recent months for naturalization timelines.",
    },
  ];

  const cards = [
    { label: "Workers", sub: "H-1B, PERM, I-140, EAD", stat: "24 updates tracked" },
    { label: "Green Cards", sub: "I-485, visa bulletin, AP", stat: "18 timelines visualized" },
    { label: "Citizenship", sub: "N-400, interview, oath", stat: "Field office trends" },
    { label: "Students", sub: "F-1, OPT, STEM OPT", stat: "12 alerts active" },
  ];

  const table = [
    ["I-485", "Employment-based", "NBC / Field Office", "8.5 mo", "+0.7 mo"],
    ["I-765", "C09", "National", "4.2 mo", "-0.4 mo"],
    ["N-400", "Naturalization", "Dallas TX", "7.1 mo", "-0.2 mo"],
    ["H-1B", "Cap filing", "USCIS", "Seasonal", "Updated"],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-lg font-semibold tracking-tight">ImmigraPulse</div>
            <div className="text-sm text-slate-500">Official-source immigration dashboard</div>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
            <a href="#" className="hover:text-slate-900">Dashboard</a>
            <a href="#" className="hover:text-slate-900">Policy Tracker</a>
            <a href="#" className="hover:text-slate-900">Processing Times</a>
            <a href="#" className="hover:text-slate-900">Citizenship</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-200">
              Built for immigrant workers, green card applicants, and citizenship seekers
            </div>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Understand what changed, whether it affects you, and how long your process may take.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              A fast, readable dashboard that turns USCIS and visa-policy updates into clear signals, visual timelines, and personalized watchlists.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-800">
                Check my category
              </button>
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">
                View processing trends
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => (
                <div key={card.label} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div className="text-sm font-semibold">{card.label}</div>
                  <div className="mt-1 text-sm text-slate-600">{card.sub}</div>
                  <div className="mt-4 text-xs font-medium text-sky-700">{card.stat}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-slate-900 p-6 text-white shadow-sm">
            <div className="text-sm font-medium text-slate-300">Your quick view</div>
            <div className="mt-4 rounded-2xl bg-white/10 p-4">
              <div className="text-sm text-slate-300">Selected path</div>
              <div className="mt-1 text-xl font-semibold">Employment-based green card</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between"><span className="text-slate-300">Latest policy signal</span><span>Stable</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-300">Processing trend</span><span>Mixed</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-300">Action needed</span><span>Monitor</span></div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-sky-400 p-4 text-slate-950">
              <div className="text-sm font-medium">This week at a glance</div>
              <div className="mt-2 text-3xl font-semibold">6</div>
              <div className="text-sm">official updates relevant to workers and applicants</div>
            </div>
          </aside>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Latest policy tracker</h2>
                <p className="mt-1 text-sm text-slate-600">Plain-English summaries linked to official sources</p>
              </div>
              <button className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300">See all</button>
            </div>
            <div className="mt-5 space-y-4">
              {updates.map((item) => (
                <article key={item.title} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-rose-50 px-2 py-1 font-medium text-rose-700 ring-1 ring-rose-200">{item.urgency}</span>
                    <span className="text-slate-500">{item.date}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-500">{item.impact}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold sm:text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Processing-time snapshot</h2>
                <p className="mt-1 text-sm text-slate-600">The tale of the tape, without the government-site friction</p>
              </div>
              <button className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300">Compare offices</button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-medium">Form</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Office</th>
                    <th className="px-4 py-3 font-medium">Current</th>
                    <th className="px-4 py-3 font-medium">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((row, idx) => (
                    <tr key={idx} className="border-t border-slate-200">
                      {row.map((cell) => (
                        <td key={cell} className="px-4 py-3 text-slate-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
              <div className="text-sm font-medium">Chart area</div>
              <div className="mt-3 h-44 rounded-xl bg-gradient-to-br from-sky-50 to-slate-100 p-4">
                <div className="flex h-full items-end gap-3">
                  {[35, 52, 44, 64, 56, 72, 68].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-xl bg-slate-900/80" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Personalized watchlist</h2>
              <p className="mt-1 text-sm text-slate-600">Users pick a path and the dashboard filters the noise automatically.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['H-1B', 'Green Card', 'Citizenship', 'F-1 / OPT', 'EAD', 'Visa Stamping'].map((chip) => (
                <span key={chip} className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200">{chip}</span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
