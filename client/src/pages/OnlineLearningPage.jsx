import {
  ArrowRight,
  Bell,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Download,
  LineChart,
  MonitorPlay,
  Radio,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';

const FEATURES = [
  { icon: UserCheck, title: 'Student Registration & Login', desc: 'Secure JWT-protected account access for enrolled students.' },
  { icon: BookOpenCheck, title: 'Course Enrollment', desc: 'Browse programs and request or activate enrollment seamlessly.' },
  { icon: MonitorPlay, title: 'Recorded Video Lectures', desc: 'Structured chapter-wise recorded lessons accessible anytime.' },
  { icon: Radio, title: 'Live Class Integration', desc: 'Direct links and schedules for upcoming live interactive classes.' },
  { icon: Download, title: 'PDF Notes & Resources', desc: 'Downloadable chapter notes, worksheets, and study guides.' },
  { icon: ClipboardCheck, title: 'Assignments & Online Tests', desc: 'Submit assignments and track quiz & mock test completion.' },
  { icon: LineChart, title: 'Progress Tracking', desc: 'Visual lesson completion percentages across every enrolled course.' },
  { icon: Bell, title: 'Notifications & Profile', desc: 'Class announcements, schedule alerts, and editable student profile.' },
];

export default function OnlineLearningPage() {
  return (
    <>
      <SEO
        title="Online Learning Platform"
        description="Access Senger Learning Academy online: live interactive classes, recorded video lectures, downloadable PDF notes, assignments, quizzes, and progress tracking."
      />
      <PageHeader
        eyebrow="SLA Digital LMS"
        title="Online Learning Platform"
        subtitle="Attend live classes, revise recorded chapter-wise lectures, download PDF notes, complete quizzes, and monitor your progress from anywhere."
        breadcrumbs={[{ label: 'Online Learning' }]}
        actions={
          <>
            <Link to="/register" className="btn-gold !py-2.5 !text-xs">
              Create Student Account <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/login" className="btn-outline-light !py-2.5 !text-xs">
              Student Login
            </Link>
          </>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <img
                  src="/images/online-studio.jpg"
                  alt="Online learning desk setup with laptop and notes"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <span className="badge-royal">Built For Focused Study</span>
              <h2 className="font-display text-3xl font-extrabold text-navy">
                One Clean Dashboard for Every Enrolled Course
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                After signing in, each student accesses only their enrolled courses, chapter-wise
                video lectures, live session links, downloadable PDF notes, assignments, and
                real-time progress tracking.
              </p>
              <ul className="space-y-2 text-sm text-ink pt-1">
                {[
                  'Accessible on laptop, tablet, and mobile screens',
                  'Clean distraction-free lesson viewing experience',
                  'Synced with Senger Learning Academy backend & admin updates',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-royal shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/dashboard" className="btn-primary !py-2.5 !text-xs">
                  Open Student Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-surface card-hover p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{f.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
