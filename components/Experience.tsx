const roles = [
  {
    period: "NOV 2025 — MAY 2026",
    title: "Data Scientist Intern",
    company: "SkyBrisk",
    location: "Remote, India",
    color: "border-cyan-300",
    bullets: [
      "Cleaned and validated real-world datasets in Python, identifying data issues through exploratory analysis before modelling.",
      "Built predictive models using statistical and machine-learning techniques to forecast business outcomes and surface trends.",
      "Presented findings to stakeholders in decision-ready technical summaries and visualizations.",
    ],
  },
  {
    period: "JUL 2025 — SEP 2025",
    title: "AI/ML Analyst (Contract)",
    company: "Codec Technologies India",
    location: "India, Hybrid",
    color: "border-violet-400",
    bullets: [
      "Automated data-preparation workflows in Python and SQL, improving data quality and reducing manual effort.",
      "Improved model accuracy by 20% through feature engineering, hyperparameter tuning and iterative validation.",
      "Evaluated AI model outputs and reported performance to cross-functional stakeholders.",
    ],
  },
  {
    period: "AUG 2022 — JUL 2025",
    title: "Data Analyst",
    company: "Softra System Pvt. Ltd.",
    location: "Pune, India",
    color: "border-blue-400",
    bullets: [
      "Cut data-processing time by 15% through SQL query optimization and ETL workflow improvements.",
      "Reduced reporting cycle time by 30% by redesigning pipelines feeding recurring business reports.",
      "Delivered 15+ Power BI and Tableau dashboards for KPI monitoring and operational reporting.",
    ],
  },
  {
    period: "FEB 2021 — JUN 2022",
    title: "Business Analyst",
    company: "Spytik Pvt. Ltd.",
    location: "Pune, India",
    color: "border-lime-300",
    bullets: [
      "Reduced executive-report preparation time by 25% through KPI dashboards and automated data collection.",
      "Gathered, analyzed and documented business requirements across cross-functional teams.",
      "Identified process inefficiencies through data analysis and improved reporting workflows.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="bg-[#030914] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-300">03 / CAREER LOG</p>
        <h2 className="text-3xl font-black md:text-5xl">Experience with measurable outcomes.</h2>
        <p className="mt-3 text-slate-400">A timeline across business analysis, data analytics and applied AI/ML.</p>
        <div className="mt-10 space-y-4">
          {roles.map((role) => (
            <article key={role.company} className={`rounded-xl border border-white/10 border-l-4 ${role.color} bg-slate-900/70 p-6 md:p-7`}>
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-cyan-300">{role.period}</p>
                  <h3 className="mt-2 text-xl font-bold">{role.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{role.company}  /  {role.location}</p>
                </div>
                <span className="font-mono text-xs text-slate-500">EXPERIENCE.LOG</span>
              </div>
              <ul className="mt-5 grid gap-2 text-sm leading-6 text-slate-300 md:grid-cols-2">
                {role.bullets.map((bullet) => <li key={bullet}>› {bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}