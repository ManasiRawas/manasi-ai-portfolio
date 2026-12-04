const projects = [
  {
    number: "02",
    type: "PREDICTIVE ANALYTICS",
    title: "Customer Churn Prediction System",
    description: "A machine-learning project focused on identifying customers at risk of leaving. Covers data preparation, feature exploration, model training and evaluation for a retention-analytics use case.",
    stack: "Python · Pandas · NumPy · Scikit-learn",
    href: "https://github.com/ManasiRawas/churn-prediction-system",
    action: "View GitHub",
  },
  {
    number: "03",
    type: "ANALYTICS ENGINEERING",
    title: "E-Commerce Analytics Data Warehouse",
    description: "An end-to-end warehouse project using dbt models to transform e-commerce data into analytics-ready reporting tables.",
    stack: "Google BigQuery · dbt · SQL",
    href: "https://github.com/ManasiRawas",
    action: "Explore GitHub",
  },
  {
    number: "04",
    type: "REPORTING AUTOMATION",
    title: "Excel Automation Dashboard",
    description: "Automates recurring reporting with VBA macros and dashboard workflows. The resume-reported outcome is 10+ hours saved per week on recurring reports.",
    stack: "Advanced Excel · VBA · Power Query",
    href: "https://github.com/ManasiRawas",
    action: "Explore GitHub",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#050D1B] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl space-y-10">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-300">02 / SELECTED WORK</p>
          <h2 className="text-3xl font-black md:text-5xl">Projects built to solve real problems.</h2>
          <p className="mt-3 text-slate-400">A selection of practical builds spanning self-service analytics, predictive modelling and data engineering.</p>
        </div>

        <article className="relative overflow-hidden rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-[#142844] to-[#0D1728] p-7 shadow-2xl md:p-10">
          <div className="absolute right-0 top-0 border-b border-l border-cyan-300/20 px-4 py-2 font-mono text-[10px] tracking-widest text-cyan-300">FLAGSHIP BUILD / 01</div>
          <p className="font-mono text-xs tracking-[0.2em] text-cyan-300">LIVE APPLICATION · DATA ANALYTICS</p>
          <h3 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">JARVIS<span className="text-cyan-300">.</span></h3>
          <p className="mt-2 font-mono text-xs text-blue-200">AI DATA ANALYST  /  INTERACTIVE CSV ANALYTICS</p>
          <p className="mt-6 max-w-3xl leading-7 text-slate-200">
            A self-service data analytics application built with Streamlit. Upload a CSV and inspect
            its structure, data quality, descriptive statistics and visual patterns through a single
            interactive workflow.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs text-cyan-300">WHAT IT DOES</p>
              <ol className="mt-3 space-y-2 text-sm text-slate-300">
                <li>01 / Upload a CSV and preview records</li>
                <li>02 / Inspect dimensions and column fields</li>
                <li>03 / Review missing values and descriptive statistics</li>
                <li>04 / Explore interactive Plotly visualizations</li>
                <li>05 / Download the dataset as CSV</li>
              </ol>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/50 p-5">
              <p className="font-mono text-xs text-cyan-300">TECH STACK</p>
              <p className="mt-3 text-sm leading-6 text-slate-200">Python · Pandas · NumPy · Streamlit · Plotly</p>
              <p className="mt-6 font-mono text-xs text-cyan-300">PROJECT LINKS</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href="https://ai-data-jarvis-ew4nkkyz7e2bgj9iwxysh4.streamlit.app/" target="_blank" rel="noreferrer" className="rounded-lg bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-200">Launch Live App ↗</a>
                <a href="https://github.com/ManasiRawas/AI-Data-JARVIS" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold hover:border-cyan-300 hover:text-cyan-200">Source Code ↗</a>
              </div>
            </div>
          </div>
        </article>

        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.number} className="rounded-xl border border-white/10 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40">
              <p className="font-mono text-[10px] tracking-wider text-cyan-300">{project.number} / {project.type}</p>
              <h3 className="mt-4 text-xl font-bold">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>
              <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[10px] leading-5 text-slate-300">{project.stack}</p>
              <a href={project.href} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-cyan-300 hover:text-cyan-200">{project.action} ↗</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}