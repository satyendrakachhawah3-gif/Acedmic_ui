import { ArrowRight, CheckCircle2, MessagesSquare, Mic, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { ENGLISH_COURSES, ENGLISH_LEVELS } from '../data/catalog';

export default function EnglishCommunicationPage() {
  return (
    <>
      <SEO
        title="English Communication Skills"
        description="Master Spoken English, Grammar, Vocabulary, Public Speaking, Personality Development, Group Discussions, and Interview Preparation at Senger Learning Academy."
      />
      <PageHeader
        eyebrow="Communication & Personality"
        title="English Communication Skills"
        subtitle="Practical speaking practice, structured grammar, public speaking, and career-ready communication across Beginner, Intermediate, and Advanced levels."
        breadcrumbs={[
          { label: 'Courses', to: '/courses' },
          { label: 'English Communication' },
        ]}
        actions={
          <Link to="/contact" className="btn-gold !py-2.5 !text-xs">
            Book Speaking Assessment <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <img
                  src="/images/english-comm.jpg"
                  alt="Interactive English communication and public speaking seminar room"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <span className="badge-gold">3 Progressive Levels</span>
              <h2 className="font-display text-3xl font-extrabold text-navy">
                From Hesitation to Confident Expression
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Every batch blends recorded lessons with live speaking classes, interactive
                assignments, and real-life roleplays so fluency develops naturally.
              </p>
              <div className="grid gap-3 pt-2">
                {ENGLISH_LEVELS.map((lvl, idx) => (
                  <div key={lvl.name} className="card-surface flex items-start gap-4 p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-xs font-bold text-gold">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-navy">
                        {lvl.name} <span className="font-medium text-royal">· {lvl.focus}</span>
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">{lvl.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* All 9 Courses Grid */}
          <div className="mt-16">
            <h2 className="text-center font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Specialized English &amp; Soft-Skill Courses
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ENGLISH_COURSES.map((course) => (
                <div key={course.id} className="card-surface card-hover p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal">
                      <MessagesSquare className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-semibold text-gold-700">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{course.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Method Strip */}
          <div className="mt-16 rounded-3xl bg-navy p-8 text-white sm:p-10">
            <h2 className="font-display text-2xl font-bold text-center">
              How Every Learner Practices at SLA
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Mic, label: 'Guided speaking practice sessions' },
                { icon: CheckCircle2, label: 'Interactive grammar & usage assignments' },
                { icon: MessagesSquare, label: 'Live speaking classes & Q&A' },
                { icon: Users, label: 'Group discussion & mock interview labs' },
                { icon: CheckCircle2, label: 'Recorded lessons for repeat revision' },
                { icon: CheckCircle2, label: 'Real-life workplace & daily exercises' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-gold" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
