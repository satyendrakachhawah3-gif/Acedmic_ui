import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { SCHOOL_BANDS, SCHOOL_FEATURES } from '../data/catalog';

export default function SchoolEducationPage() {
  const [selectedMedium, setSelectedMedium] = useState('All');
  const [activeStream, setActiveStream] = useState('Science');

  const seniorBand = SCHOOL_BANDS.find((b) => b.id === 'class-11-12');
  const streamObj = seniorBand?.streams.find((s) => s.name === activeStream);

  return (
    <>
      <SEO
        title="School Education (Class 1–12)"
        description="Structured Class 1 to Class 12 education at Senger Learning Academy in both Hindi Medium and English Medium. Class 11–12 streams: Science, Commerce, and Arts."
      />
      <PageHeader
        eyebrow="School Education · Class 1–12"
        title="Strong School Foundations From Class 1 to Class 12"
        subtitle="Available in both Hindi Medium and English Medium across Online and Offline classes — with subject-wise clarity, weekly tests, and continuous progress tracking."
        breadcrumbs={[
          { label: 'Courses', to: '/courses' },
          { label: 'School Education' },
        ]}
        actions={
          <>
            <Link to="/hindi-medium" className="btn-gold !py-2.5 !text-xs">
              Hindi Medium Track
            </Link>
            <Link to="/english-medium" className="btn-outline-light !py-2.5 !text-xs">
              English Medium Track
            </Link>
          </>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          {/* Intro Banner with Visual */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <img
                  src="/images/school-academics.jpg"
                  alt="School academics textbooks and study setup"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="badge-royal">Choose Your Medium</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy">
                Seamless Support for Hindi &amp; English Medium Learners
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Every student deserves to learn in the language they think best in. We offer
                dedicated batch options and notes for both Hindi Medium and English Medium students
                from Class 1 through Class 12.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['All', 'Hindi Medium', 'English Medium'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMedium(m)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      selectedMedium === m
                        ? 'bg-navy text-white'
                        : 'border border-slate-200 bg-white text-ink hover:border-royal/40'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Showing curriculum view for:{' '}
                <span className="font-semibold text-navy">{selectedMedium}</span>
              </p>
            </div>
          </div>

          {/* 4 Class Band Cards */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SCHOOL_BANDS.map((band) => (
              <div key={band.id} className="card-surface p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="badge-gold !text-[10px]">{band.subtitle}</span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-navy">{band.title}</h3>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold">
                    <BookOpen className="h-6 w-6" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{band.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {band.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {sub}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {band.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-6">
                  <span className="text-xs font-medium text-slate-500">
                    {selectedMedium === 'All' ? 'Hindi & English Medium' : selectedMedium} · Online &amp; Offline
                  </span>
                  <Link to="/contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:text-navy">
                    Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Class 11-12 Streams Selector */}
          <div className="mt-16 rounded-3xl bg-navy p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="badge-gold-dark">Class 11 &amp; Class 12 Streams</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                  Explore Senior Secondary Stream Subjects
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {seniorBand?.streams.map((stream) => (
                  <button
                    key={stream.name}
                    type="button"
                    onClick={() => setActiveStream(stream.name)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                      activeStream === stream.name
                        ? 'bg-gold text-navy'
                        : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {stream.name}
                  </button>
                ))}
              </div>
            </div>

            {streamObj && (
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {streamObj.subjects.map((subject) => (
                  <div
                    key={subject}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-medium text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    {subject}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Core Features Grid */}
          <div className="mt-16">
            <h2 className="text-center font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Included in Every School Program
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SCHOOL_FEATURES.map((feat) => (
                <div key={feat} className="card-surface flex items-center gap-3 p-4">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-royal" />
                  <span className="text-sm font-medium text-ink">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
