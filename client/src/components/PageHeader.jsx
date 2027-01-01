import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHeader({ eyebrow, title, subtitle, breadcrumbs = [], actions }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 bg-grid-navy opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-royal/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-sla relative z-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
            <Link to="/" className="transition hover:text-gold-200">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="transition hover:text-gold-200">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-200">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          {eyebrow && <span className="badge-gold-dark mb-4">{eyebrow}</span>}
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
}
