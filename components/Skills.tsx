const groups = [
  {
    title: "DATA OPERATIONS & QUALITY",
    description: "The foundations of reliable analytics and trustworthy reporting.",
    skills: "Data Processing · Data Quality Assurance · Validation · Reconciliation · Cleansing · Transformation · ETL/ELT · Root Cause Analysis · Troubleshooting · KPI Monitoring · Operational Reporting",
    accent: "border-cyan-300",
  },
  {
    title: "PROGRAMMING & DATABASES",
    description: "Tools for preparing, querying and transforming data.",
    skills: "SQL (CTEs, Window Functions, Query Optimization) · Python · Pandas · NumPy · VBA · MySQL · Oracle SQL · SQL Server · Google BigQuery · dbt · CSV / JSON Processing",
    accent: "border-blue-400",
  },
  {
    title: "BI & REPORTING",
    description: "Turning operational and business data into decision-ready views.",
    skills: "Power BI · DAX · Power Query · Power Pivot · Tableau · Advanced Excel · KPI Dashboards · MIS / Executive Reporting · Data Visualization",
    accent: "border-violet-400",
  },
  {
    title: "PROJECT & OPERATIONS",
    description: "Working across teams to deliver clear, documented outcomes.",
    skills: "Project Coordination · Process Improvement · Technical Documentation · Stakeholder Management · Client Communication · UAT · Agile / Scrum · Jira",
    accent: "border-lime-300",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#030914] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-300">04 / SKILL MAP</p>
        <h2 className="text-3xl font-black md:text-5xl">The toolkit behind the work.</h2>
        <p className="mt-3 max-w-3xl text-slate-400">A practical mix of data quality, programming, BI delivery and project operations.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {groups.map((group, index) => (
            <article key={group.title} className={`rounded-xl border border-white/10 border-l-4 ${group.accent} bg-slate-900/70 p-6`}>
              <p className="font-mono text-xs text-cyan-300">0{index + 1} / CAPABILITY</p>
              <h3 className="mt-3 text-lg font-bold">{group.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{group.description}</p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-200">{group.skills}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-slate-950/50 p-5">
          <p className="font-mono text-xs text-cyan-300">FOUNDATIONAL KNOWLEDGE / LEARNING</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">eDiscovery fundamentals · EDRM · RelativityOne concepts · Metadata · Regex · XML parsing · Shell scripting · NoSQL · Data security · Encryption · Compliance · Data governance</p>
        </div>
      </div>
    </section>
  );
}