export default function Home() {
  const faqs = [
    {
      q: "How are transparency scores calculated?",
      a: "Scores are based on crowdsourced reports: response rates, time-to-feedback, interview stage reached, and whether candidates received any closure after rejection."
    },
    {
      q: "Are submissions truly anonymous?",
      a: "Yes. We never store identifying information with reports. Your account email is kept separate from any company review you submit."
    },
    {
      q: "Can companies respond to reports?",
      a: "Verified company representatives can post official responses to reports, giving both sides a voice and improving overall transparency."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Job Search Intelligence
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Stop Getting{" "}
          <span className="text-[#58a6ff]">Ghosted</span>
          <br />by Employers
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          GhostWatch crowdsources interview experiences to expose companies with poor hiring practices.
          Search transparency scores, read real reports, and apply with confidence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Tracking — $9/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <p className="mt-6 text-sm text-[#8b949e]">Join 12,000+ job seekers already using GhostWatch</p>
      </section>

      {/* Stats bar */}
      <section id="how-it-works" className="border-y border-[#21262d] bg-[#161b22]">
        <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "48K+", label: "Companies Tracked" },
            { value: "210K+", label: "Reports Submitted" },
            { value: "73%", label: "Ghosting Rate Exposed" },
            { value: "4.8★", label: "User Rating" }
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-[#58a6ff]">{s.value}</div>
              <div className="text-sm text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">Full access. No tiers. No surprises.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited company searches",
              "Full transparency score breakdowns",
              "Submit anonymous ghosting reports",
              "Email alerts for saved companies",
              "Interview process timelines",
              "Verified company responses"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} GhostWatch. Built for job seekers, by job seekers.</p>
      </footer>
    </main>
  );
}
