import { ArrowRight, BookOpen, Code2, Database, MessageSquareQuote, MessagesSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import EducatorAvatar from '../components/EducatorAvatar';
import { SITE } from '../config/site';

export default function EducatorPage() {
  return (
    <>
      <SEO
        title="Our Educator – Rohit Senger"
        description="Meet Rohit Senger, Founder and Main Educator of Senger Learning Academy (SLA) — teaching school academics, English communication, programming, and Data Engineering."
      />
      <PageHeader
        eyebrow="Founder & Main Educator"
        title={`Meet Your Educator – ${SITE.founder}`}
        subtitle="Dedicated to simplifying concepts, building strong communication confidence, and guiding learners toward practical technology skills."
        breadcrumbs={[{ label: 'Our Educator' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <EducatorAvatar />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="badge-royal">Teaching Philosophy</span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-navy">
                  Clarity First. Confidence Always.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  <strong className="text-navy">{SITE.founder}</strong> founded{' '}
                  <strong className="text-navy">{SITE.name} ({SITE.shortName})</strong> to bridge
                  the gap between classroom theory, everyday English communication, and practical
                  technology education. His teaching focuses on structured fundamentals, approachable
                  bilingual explanations (Hindi &amp; English), and consistent hands-on practice.
                </p>
              </div>

              <blockquote className="rounded-3xl bg-navy p-7 text-white shadow-card">
                <MessageSquareQuote className="h-8 w-8 text-gold" />
                <p className="mt-3 font-serif text-xl italic leading-relaxed text-gold-100">
                  “{SITE.quote}”
                </p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                  — {SITE.founder}
                </footer>
              </blockquote>

              <div>
                <h3 className="font-display text-xl font-bold text-navy">
                  Subjects &amp; Technologies Taught
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: BookOpen,
                      title: 'School Education (Class 1–12)',
                      desc: 'Hindi Medium & English Medium academic foundation and board preparation.',
                    },
                    {
                      icon: MessagesSquare,
                      title: 'English Communication',
                      desc: 'Spoken English, grammar, vocabulary, public speaking, personality & interviews.',
                    },
                    {
                      icon: Code2,
                      title: 'Programming & MERN Stack',
                      desc: 'C, C++, Java, Python, HTML/CSS/JS, React.js, Node.js, Express.js & MongoDB.',
                    },
                    {
                      icon: Database,
                      title: 'Data Engineering',
                      desc: 'Python, SQL, Advanced SQL, Warehousing, ETL/ELT, Hadoop, Spark & Cloud.',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="card-surface p-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="mt-3 font-display text-base font-bold text-navy">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                <strong className="text-navy">Verified Details Note:</strong> Only verified
                academic credentials, teaching years, and institutional milestones should be added
                to this profile by the administrator. SLA never publishes fabricated numbers or
                unverified claims.
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/courses" className="btn-primary">
                  Explore Courses <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-outline-navy">
                  Connect With SLA
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
