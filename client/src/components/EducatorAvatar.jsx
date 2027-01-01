import { Award, GraduationCap } from 'lucide-react';
import { SITE } from '../config/site';

export default function EducatorAvatar() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-royal/30 via-transparent to-gold/35 blur-lg" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-gradient-to-b from-navy via-navy-800 to-navy-950 p-6 text-white shadow-card">
        <div className="absolute inset-0 bg-grid-navy opacity-40" aria-hidden="true" />

        <div className="relative flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 text-center backdrop-blur-sm">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold/70 bg-gradient-to-br from-royal/40 to-navy shadow-gold">
            <span className="font-display text-4xl font-extrabold tracking-tight text-white">
              RS
            </span>
          </div>
          <p className="mt-5 font-display text-xl font-bold text-white">{SITE.founder}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">
            Founder &amp; Main Educator
          </p>
          <p className="mt-4 max-w-[210px] text-[11px] leading-relaxed text-slate-300">
            Official portrait placeholder — replace with Rohit Senger’s studio photograph in{' '}
            <code className="text-gold-200">client/public/images/</code>.
          </p>
        </div>

        <div className="relative mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
            <GraduationCap className="h-4 w-4 text-gold" /> Senger Learning Academy
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-gold-200">
            <Award className="h-3.5 w-3.5" /> SLA
          </span>
        </div>
      </div>
    </div>
  );
}
