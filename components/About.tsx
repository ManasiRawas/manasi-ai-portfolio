"use client";

import { motion } from "framer-motion";
import { Database, ShieldCheck, LineChart, Workflow } from "lucide-react";
import Container from "./Container";

const highlights = [
  { icon: Database, title: "Data Operations & Quality", description: "Data processing, validation, reconciliation, cleansing, troubleshooting and reliable ETL/ELT workflows." },
  { icon: LineChart, title: "Business Intelligence", description: "Power BI, Tableau, KPI dashboards, MIS reporting and clear communication of operational performance." },
  { icon: Workflow, title: "Automation & Delivery", description: "SQL and Python workflow improvements, recurring-report automation, documentation and cross-functional delivery." },
  { icon: ShieldCheck, title: "Applied Analytics & AI", description: "Exploratory analysis, predictive modelling, model evaluation and AI-assisted analytics projects." },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#050D1B] py-24 text-white">
      <Container>
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-300">01 / PROFILE</p>
            <h2 className="text-3xl font-black md:text-5xl">A practical, end-to-end analyst.</h2>
            <p className="mt-6 max-w-4xl text-base leading-8 text-slate-300">
              I’m Manasi Rawas, a data and business analytics professional with 5+ years of experience
              across data processing, validation, BI reporting, database management and operational
              reporting. I connect stakeholder needs with reliable data workflows, clear dashboards
              and decision-ready analysis. My project work extends that foundation into predictive
              modelling, data warehousing and AI-assisted analytics.
            </p>
          </motion.div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <motion.article key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-xl border border-white/10 bg-slate-900/70 p-6">
                <div className="mb-4 inline-flex rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-3"><Icon className="h-6 w-6 text-cyan-300" /></div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}