import { motion } from 'framer-motion';
import { Cloud, Database, Layers, Server, Sparkles } from 'lucide-react';

const STAGES = [
  { label: 'Sources', sub: 'APIs · DBs · Files', icon: Server },
  { label: 'Ingestion', sub: 'Python · ETL / ELT', icon: Layers },
  { label: 'Processing', sub: 'Hadoop · Spark', icon: Sparkles },
  { label: 'Warehouse', sub: 'Advanced SQL · Star', icon: Database },
  { label: 'Cloud & BI', sub: 'AWS · Azure Labs', icon: Cloud },
];

export default function DataPipelineVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-navy p-6 shadow-2xl sm:p-8">
      <div className="absolute inset-0 bg-grid-navy opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-royal/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200">
              Reference Architecture
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              End-to-End Modern Data Pipeline
            </h3>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            Hands-On Track
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.35 }}
                className="relative rounded-2xl border border-white/15 bg-white/5 p-4 text-center backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/10"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-royal/25 text-gold-200 ring-1 ring-white/15">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-3 font-display text-xs font-bold text-white">{stage.label}</div>
                <div className="mt-1 text-[11px] text-slate-300">{stage.sub}</div>
                {idx < STAGES.length - 1 && (
                  <span
                    className="hidden sm:block absolute -right-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_8px_#D9A62E]"
                    aria-hidden="true"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {['PySpark Transformations', 'Data Quality & Schemas', 'Portfolio Capstone Ready'].map(
            (chip) => (
              <div
                key={chip}
                className="rounded-xl border border-white/10 bg-navy-950/60 px-3.5 py-2.5 text-center text-xs font-medium text-slate-200"
              >
                {chip}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
