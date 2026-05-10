export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Engineering Hiring Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calibrate Coding Interview<br />
          <span className="text-[#58a6ff]">Question Difficulty</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload your coding questions, get AI-predicted difficulty scores, and track real candidate pass/fail rates — so your bar is always calibrated.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Calibrating — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No contracts.</p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 text-left">
          {[
            { icon: '🧠', title: 'AI Difficulty Scoring', desc: 'Instant predicted difficulty ratings for any coding question.' },
            { icon: '📊', title: 'Pass Rate Tracking', desc: 'Log outcomes and see real pass/fail rates by candidate level.' },
            { icon: '🎯', title: 'Calibrated Bar', desc: 'Align your team on consistent, data-backed difficulty standards.' }
          ].map(f => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="text-white font-semibold mb-1">{f.title}</div>
              <div className="text-[#8b949e] text-sm">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited question uploads',
              'AI difficulty calibration',
              'Candidate performance tracking',
              'Pass/fail rate analytics',
              'Multi-level candidate segmentation',
              'Export reports as CSV'
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does AI difficulty scoring work?',
              a: 'Our model analyzes question structure, required concepts, and typical solution complexity to predict a difficulty rating from Easy to Hard, benchmarked against industry standards.'
            },
            {
              q: 'Can I track performance across different candidate levels?',
              a: 'Yes. You can segment pass/fail data by candidate level (junior, mid, senior) to see how each question performs across your hiring pipeline.'
            },
            {
              q: 'Is my question data kept private?',
              a: 'Absolutely. Your questions and candidate data are private to your account and never used to train shared models or shared with other users.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Interview Difficulty Calibrator. All rights reserved.
      </footer>
    </main>
  )
}
