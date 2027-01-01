import { ArrowRight, CheckCircle2, Code2, Database, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import DataPipelineVisual from '../components/DataPipelineVisual';
import { PROGRAMMING_COURSES, WEB_DEV_TRACK } from '../data/catalog';

export default function TechnologyCoursesPage() {
  return (
    <>
      <SEO
        title="Technology & Professional Courses"
        description="Build practical software and data careers with SLA: Programming Fundamentals (C, C++, Java, Python), Full-Stack MERN Web Development, and Data Engineering."
      />
      <PageHeader
        eyebrow="Technology & Professional Skills"
        title="Technology Courses Built for Practical Careers"
        subtitle="Master core programming languages, Full-Stack MERN web applications, and end-to-end Data Engineering through hands-on coding exercises, real projects, and career mentoring."
        breadcrumbs={[
          { label: 'Courses', to: '/courses' },
          { label: 'Technology Courses' },
        ]}
        actions={
          <Link to="/data-engineering" className="btn-gold !py-2.5 !text-xs">
            Explore Data Engineering <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla space-y-16">
          {/* Programming Fundamentals */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  Programming Fundamentals
                </h2>
                <p className="text-sm text-slate-600">
                  Clean foundations in logic building, data structures, and object-oriented design.
                </p>
              </div>
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROGRAMMING_COURSES.map((lang) => (
                <div key={lang.name} className="card-surface card-hover p-6">
                  <span className="badge-royal !text-[10px]">{lang.badge}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy">{lang.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{lang.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* MERN Web Dev */}
          <div className="card-surface p-8 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="badge-gold">Full-Stack Development</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  {WEB_DEV_TRACK.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Learn modern frontend interfaces, secure REST APIs, database schema modeling, and
                  production deployment by building full-stack projects from scratch.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-navy">
                  {['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'].map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1 rounded-lg bg-royal-50 px-2.5 py-1 text-royal-700">
                      <Globe2 className="h-3 w-3" /> {tech}
                    </span>
                  ))}
                </div>
                <Link to="/register" className="btn-primary mt-6 !py-2.5 !text-xs">
                  Enroll in MERN Track <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
                {WEB_DEV_TRACK.modules.map((mod) => (
                  <div key={mod} className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Data Engineering Teaser */}
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                  <Database className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    Data Engineering Track
                  </h2>
                  <p className="text-sm text-slate-600">
                    Python, SQL, Advanced SQL, Warehousing, ETL/ELT, Hadoop, Spark &amp; Cloud.
                  </p>
                </div>
              </div>
              <Link to="/data-engineering" className="btn-gold !py-2.5 !text-xs">
                View Full 11-Module Syllabus <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <DataPipelineVisual />
          </div>
        </div>
      </section>
    </>
  );
}
