export default function Contact() {
  return (
    <section id="contact" className="bg-[#030914] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-[#172943] via-[#101E34] to-[#0B1424] p-8 shadow-2xl md:p-12">
          <p className="font-mono text-xs tracking-[0.2em] text-cyan-300">05 / OPEN TO OPPORTUNITIES · 2026</p>
          <div className="mt-5 grid gap-10 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <h2 className="text-4xl font-black leading-tight md:text-6xl">LET’S BUILD<br />WHAT’S NEXT.</h2>
              <p className="mt-5 max-w-2xl leading-7 text-slate-300">
                I’m interested in opportunities where data quality, analytics, reporting,
                automation and applied AI can help teams make better decisions. Open to
                remote, hybrid and international teams.
              </p>
              <p className="mt-6 font-mono text-xs leading-6 text-cyan-200">
                TARGET ROLES<br />
                Data Operations Analyst · Data Analyst · BI / Reporting Analyst · Business Analyst ·
                Product Analyst · Analytics Engineer · AI Evaluation / ML Analyst
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="mailto:manasirawas26@gmail.com" className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200">Email Me ↗</a>
                <a href="https://linkedin.com/in/manasi-rawas-analytics" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold hover:border-cyan-300 hover:text-cyan-200">LinkedIn ↗</a>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/50 p-6">
              <p className="font-mono text-xs text-cyan-300">CONTACT.ENDPOINTS</p>
              <dl className="mt-5 space-y-4 text-sm">
                <div><dt className="font-mono text-[10px] text-slate-500">EMAIL</dt><dd className="mt-1">manasirawas26@gmail.com</dd></div>
                <div><dt className="font-mono text-[10px] text-slate-500">PHONE</dt><dd className="mt-1">+91 98607 92769</dd></div>
                <div><dt className="font-mono text-[10px] text-slate-500">LOCATION</dt><dd className="mt-1">Pune, Maharashtra, India</dd></div>
                <div><dt className="font-mono text-[10px] text-slate-500">GITHUB</dt><dd className="mt-1"><a href="https://github.com/ManasiRawas" target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">github.com/ManasiRawas</a></dd></div>
                <div><dt className="font-mono text-[10px] text-slate-500">PORTFOLIO</dt><dd className="mt-1"><a href="https://manasi-ai-portfolio-fmnw6a04a-manasi-rawas.vercel.app" target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">MANASI AI OS ↗</a></dd></div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}