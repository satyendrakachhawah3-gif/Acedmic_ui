import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import { SCHOOL_BANDS, SCHOOL_FEATURES } from '../data/catalog';

export default function EnglishMediumPage() {
  return (
    <>
      <SEO
        title="English Medium (Class 1–12)"
        description="Dedicated English Medium coaching for Class 1 to Class 12 at Senger Learning Academy (SLA) with structured answer writing, notes, live online classes, and offline mentoring."
      />
      <PageHeader
        eyebrow="School Education · English Medium"
        title="English Medium Education (Class 1–12)"
        subtitle="Clear English-first academic coaching designed to build analytical depth, crisp written expression, and strong exam performance from Primary to Class 12."
        breadcrumbs={[
          { label: 'School Education', to: '/school-education' },
          { label: 'English Medium' },
        ]}
        actions={
          <Link to="/hindi-medium" className="btn-outline-light !py-2.5 !text-xs">
            Switch to Hindi Medium
          </Link>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid gap-6 md:grid-cols-2">
            {SCHOOL_BANDS.map((band) => (
              <div key={band.id} className="card-surface p-7">
                <div className="flex items-center justify-between">
                  <span className="badge-royal !text-[10px]">English Medium</span>
                  <BookOpen className="h-5 w-5 text-navy" />
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy">{band.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{band.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {band.subjects.map((sub) => (
                    <span key={sub} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-ink">
                      {sub}
                    </span>
                  ))}
                </div>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                  {band.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-royal" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-extrabold text-navy">
                Built for Clarity &amp; Strong Answer Presentation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Along with complete subject coverage, we emphasize crisp note-making, structured
                long-answer writing, vocabulary comfort, and timed practice tests.
              </p>
              <ul className="mt-5 space-y-2.5">
                {SCHOOL_FEATURES.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-royal" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/online-learning" className="btn-outline-navy mt-6 !text-xs">
                View Online Learning Portal <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm defaultMedium="English Medium" title="English Medium Admission Enquiry" compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
