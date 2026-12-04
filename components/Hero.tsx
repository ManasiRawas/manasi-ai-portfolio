"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const proof = [
  { value: "5+", label: "YEARS EXPERIENCE" },
  { value: "15%", label: "FASTER DATA PROCESSING" },
  { value: "30%", label: "SHORTER REPORTING CYCLE" },
  { value: "15+", label: "BI DASHBOARDS" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#030712_0%,#0b1730_55%,#07101f_100%)]" />
      <div className="absolute inset-x-6 top-24 h-px bg-gradient-to-r from-cyan-400/70 via-blue-400/20 to-transparent" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
            DATA / INTELLIGENCE / IMPACT
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black leading-[1.02] tracking-tight md:text-7xl"
          >
            MANASI
            <span className="block text-blue-400">RAWAS<span className="text-cyan-300">.</span></span>
          </motion.h1>
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-wide text-slate-200 md:text-base">
              DATA OPERATIONS  /  DATA ANALYTICS  /  BUSINESS INTELLIGENCE
            </p>
            <TypeAnimation
              sequence={["Data Analyst", 1200, "BI & Reporting Analyst", 1200, "Business Analyst", 1200, "AI / ML Project Builder", 1200]}
              wrapper="span"
              speed={48}
              repeat={Infinity}
              className="font-mono text-sm text-cyan-300 md:text-base"
            />
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-300">
            I work across the data lifecycle — from validation, SQL and operational reporting
            to BI dashboards, process improvement and applied machine-learning projects.
            I turn business needs into reliable data workflows and decision-ready insight.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href="#projects" className="rounded-lg border border-cyan-300/40 bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">
              Explore Projects <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200">
              Contact Me
            </a>
          </div>
          <div className="max-w-2xl rounded-xl border border-cyan-300/20 bg-slate-950/70 p-4 font-mono text-xs leading-6 text-slate-300 shadow-2xl">
            <p className="mb-2 text-slate-500">manasi@analytics-os:~$ profile --summary</p>
            <p><span className="text-cyan-300">focus</span> = ["Data Ops", "BI", "Analytics", "AI/ML"]</p>
            <p><span className="text-cyan-300">workflow</span> = "Understand → Validate → Analyze → Deliver"</p>
            <p className="text-lime-300">status: open_to_opportunities</p>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
          <div className="absolute inset-4 rounded-2xl border border-cyan-300/20 translate-x-3 translate-y-3" />
          <div className="relative rounded-2xl border border-white/10 bg-slate-900/60 p-3 shadow-2xl">
            <Image src="/images/profile.png" alt="Manasi Rawas" width={420} height={420} priority className="rounded-xl object-cover" />
            <div className="absolute -bottom-5 -left-5 rounded-lg border border-cyan-300/30 bg-slate-950 px-4 py-3 font-mono text-xs shadow-xl">
              <span className="text-cyan-300">●</span> AVAILABLE FOR DATA & ANALYTICS ROLES
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-y border-white/10 bg-slate-950/80">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">
          {proof.map((item) => (
            <div key={item.label} className="px-5 py-4">
              <p className="text-2xl font-black text-white md:text-3xl">{item.value}</p>
              <p className="mt-1 font-mono text-[9px] tracking-wider text-cyan-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}