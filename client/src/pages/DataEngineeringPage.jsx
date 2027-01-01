import { ArrowRight, CheckCircle2, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import DataPipelineVisual from '../components/DataPipelineVisual';
import EnquiryForm from '../components/EnquiryForm';
import { DATA_ENGINEERING_MODULES } from '../data/catalog';

export default function DataEngineeringPage() {
  return (
    <>
      <SEO
        title="Data Engineering Course"
        description="Complete Data Engineering curriculum at Senger Learning Academy: Python, SQL, Advanced SQL, Data Warehousing, ETL/ELT, Apache Hadoop, Apache Spark, Cloud, AWS/Azure, and real-world projects."
      />
      <PageHeader
        eyebrow="Flagship Career Program"
        title="Data Engineering Complete Track"
        subtitle="Master the full modern data stack — from Python and Advanced SQL to Data Warehousing, ETL/ELT Pipelines, Apache Hadoop, Apache Spark, and Cloud Fundamentals on AWS & Azure."
        breadcrumbs={[
          { label: 'Technology Courses', to: '/technology-courses' },
          { label: 'Data Engineering' },
        ]}
        actions={
          <>
            <Link to="/register" className="btn-gold !py-2.5 !text-xs">
              Enroll in Data Engineering <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/contact" className="btn-outline-light !py-2.5 !text-xs">
              Request Curriculum Call
            </Link>
          </>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <DataPipelineVisual />

          <div className="mt-16">
            <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Complete 11-Module Curriculum
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Every module pairs conceptual clarity with hands-on SQL queries, PySpark notebooks,
              pipeline exercises, and portfolio-ready documentation.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DATA_ENGINEERING_MODULES.map((mod, idx) => (
                <div key={mod.title} className="card-surface card-hover p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold uppercase tracking-wider text-gold-700">
                      Module {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Database className="h-4 w-4 text-royal" />
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-navy">{mod.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="badge-gold">Career Readiness</span>
              <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                Built Around Practical Engineering Habits
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Instead of memorizing slides, learners build real pipelines, debug SQL query plans,
                model dimensional warehouses, and prepare clear walkthroughs for technical
                interviews.
              </p>
              <ul className="space-y-2.5 text-sm text-ink">
                {[
                  'Practical SQL & Python coding assignments',
                  'Hands-on ETL / ELT pipeline design labs',
                  'Apache Spark & PySpark transformation projects',
                  'Cloud storage & IAM fundamentals (AWS / Azure)',
                  'Technical interview guidance & resume review',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-royal" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                defaultCourse="Data Engineering Track"
                title="Enquire About Data Engineering Batch"
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
