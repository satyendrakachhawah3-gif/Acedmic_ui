import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  GraduationCap,
  Laptop,
  MessageSquareQuote,
  MessagesSquare,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ParticleCanvas from '../components/ParticleCanvas';
import EducatorAvatar from '../components/EducatorAvatar';
import EnquiryForm from '../components/EnquiryForm';
import DataPipelineVisual from '../components/DataPipelineVisual';
import {
  ENGLISH_COURSES,
  PROGRAMMING_COURSES,
  SCHOOL_BANDS,
  WEB_DEV_TRACK,
} from '../data/catalog';
import { SITE } from '../config/site';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

export default function HomePage() {
  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(SITE.heroVideoUrl) && !videoError;

  return (
    <>
      <SEO
        title="Home"
        description="Welcome to Senger Learning Academy (SLA), founded and taught by Rohit Senger. Online and Offline classes for Class 1–12 (Hindi & English Medium), English Communication, Programming, MERN Stack, and Data Engineering."
      />

      {/* Full-Screen Hero Section */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-navy pt-20 pb-16 text-white">
        {/* Background Media Layer */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/images/hero-poster.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-55 motion-safe:animate-ken-burns"
          />
          {showVideo && (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/hero-poster.jpg"
              onError={() => setVideoError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={SITE.heroVideoUrl} type="video/mp4" />
            </video>
          )}
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-grid-navy opacity-25" />
          <ParticleCanvas className="absolute inset-0" density={44} />
        </div>

        <div className="container-sla relative z-10 py-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-8"
            >
              <span className="badge-gold-dark mb-5">
                <Sparkles className="h-3.5 w-3.5" /> {SITE.tagline}
              </span>

              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4rem]">
                Welcome to{' '}
                <span className="text-gradient-gold">Senger Learning Academy</span>
              </h1>

              <p className="mt-5 max-w-2xl font-display text-lg font-medium text-blue-100 sm:text-2xl">
                Your Journey Towards Knowledge, Skills &amp; Success Starts Here.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                Learn from experienced educators through online and offline classes. From Class 1 to
                12 to English Communication and Data Engineering, we help students build knowledge
                and prepare for the future.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/courses" className="btn-gold">
                  Explore Our Courses <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/register" className="btn-outline-light">
                  Enroll Now
                </Link>
              </div>

              {/* Three Pillars */}
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: MonitorPlay,
                    title: 'Online Learning',
                    desc: 'Live classes, recorded lectures & PDF notes',
                  },
                  {
                    icon: Building2,
                    title: 'Offline Classroom Learning',
                    desc: 'Interactive in-person batches & labs',
                  },
                  {
                    icon: UserCheck,
                    title: 'Expert Guidance by Rohit Senger',
                    desc: 'Concept clarity & personal mentorship',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="glass-dark flex items-start gap-3 rounded-2xl p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/30 text-gold-200 ring-1 ring-white/15">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-sm font-bold text-white">{item.title}</h2>
                        <p className="mt-0.5 text-xs text-slate-300">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Quick Program Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="hidden lg:col-span-4 lg:block"
            >
              <div className="glass-dark rounded-3xl p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">
                  Three Core Tracks
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    {
                      to: '/school-education',
                      icon: GraduationCap,
                      title: 'School Education (1–12)',
                      sub: 'Hindi & English Medium · Sci, Com, Arts',
                    },
                    {
                      to: '/english-communication',
                      icon: MessagesSquare,
                      title: 'English Communication',
                      sub: 'Spoken, Grammar, Public Speaking & Interviews',
                    },
                    {
                      to: '/data-engineering',
                      icon: Database,
                      title: 'Technology & Data Engineering',
                      sub: 'Python, SQL, Spark, Cloud, C/C++/Java & MERN',
                    },
                  ].map((track) => {
                    const Icon = track.icon;
                    return (
                      <Link
                        key={track.to}
                        to={track.to}
                        className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-gold/45 hover:bg-white/10"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-200 ring-1 ring-gold/30">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-bold text-white">
                            {track.title}
                          </div>
                          <div className="truncate text-xs text-slate-300">{track.sub}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-gold-200" />
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-royal-700"
                  >
                    Book Free Academic Counselling <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Programs Section */}
      <section className="relative bg-slate-50 py-20 sm:py-24">
        <div className="container-sla">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="badge-gold">Our Education Programs</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Structured Learning Across Every Stage
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Whether you are building strong school fundamentals, mastering fluent English
              communication, or launching a career in Data Engineering and Full-Stack Development —
              SLA gives you one trusted academy.
            </p>
          </motion.div>

          {/* Track A: School Education */}
          <motion.div {...fadeUp} className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="badge-royal">Program 01 · School Education</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Class 1 to Class 12 — Hindi &amp; English Medium
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to="/hindi-medium" className="btn-outline-navy !py-2 !text-xs">
                  Hindi Medium
                </Link>
                <Link to="/english-medium" className="btn-outline-navy !py-2 !text-xs">
                  English Medium
                </Link>
                <Link to="/school-education" className="btn-primary !py-2 !text-xs">
                  View Full Program <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {SCHOOL_BANDS.map((band) => (
                <div key={band.id} className="card-surface card-hover flex flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-royal-50 px-2.5 py-1 text-[11px] font-semibold text-royal-700">
                      Hindi &amp; English
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-navy">{band.title}</h4>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                    {band.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{band.description}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {band.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <Link
                      to="/school-education"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal transition hover:text-navy"
                    >
                      Explore Syllabus <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Track B: English Communication */}
          <motion.div
            {...fadeUp}
            className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft"
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[260px] lg:col-span-5">
                <img
                  src="/images/english-comm.jpg"
                  alt="Senger Learning Academy English Communication seminar space"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="badge-gold-dark">Program 02</span>
                  <h3 className="mt-2 font-display text-2xl font-bold">
                    English Communication Skills
                  </h3>
                  <p className="mt-1 text-xs text-slate-200">
                    Beginner · Intermediate · Advanced Tracks
                  </p>
                </div>
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7">
                <p className="text-sm leading-relaxed text-slate-600">
                  Move beyond memorizing rules to speaking with clarity, composure, and confidence
                  in classrooms, interviews, group discussions, and professional workplaces.
                </p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {ENGLISH_COURSES.map((course) => (
                    <div
                      key={course.id}
                      className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-royal/30 hover:bg-royal-50/50"
                    >
                      {course.title}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link to="/english-communication" className="btn-primary !py-2.5 !text-xs">
                    Explore English Program <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link to="/contact" className="btn-outline-navy !py-2.5 !text-xs">
                    Book Speaking Assessment
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Track C: Technology & Data Engineering */}
          <motion.div {...fadeUp} className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="badge-royal">Program 03 · Technology &amp; Careers</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Data Engineering, Programming &amp; Full-Stack MERN
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to="/data-engineering" className="btn-gold !py-2 !text-xs">
                  Data Engineering Track
                </Link>
                <Link to="/technology-courses" className="btn-primary !py-2 !text-xs">
                  All Tech Courses <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-7">
              <DataPipelineVisual />
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div className="card-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal">
                    <Code2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold text-navy">
                      Programming Fundamentals
                    </h4>
                    <p className="text-xs text-slate-500">Logic, OOP &amp; coding exercises</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PROGRAMMING_COURSES.map((item) => (
                    <div key={item.name} className="rounded-xl border border-slate-200 p-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700">
                        {item.badge}
                      </span>
                      <div className="mt-1 font-display text-sm font-bold text-navy">
                        {item.name}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{item.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                    <Laptop className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold text-navy">
                      {WEB_DEV_TRACK.title}
                    </h4>
                    <p className="text-xs text-slate-500">Frontend to Backend &amp; Deployment</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {WEB_DEV_TRACK.modules.map((mod) => (
                    <li
                      key={mod}
                      className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Online & Offline Dual Mode Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-sla">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="badge-gold">Flexible Learning Modes</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
              Learn Online, Offline — Or Both
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Choose the mode that fits your routine without compromising teaching quality, notes,
              or personal attention.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {/* Online Card */}
            <motion.div {...fadeUp} className="card-surface overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/online-studio.jpg"
                  alt="Online learning desk setup"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <span className="badge-gold-dark">Online Platform</span>
                  <h3 className="mt-1.5 font-display text-xl font-bold">
                    Digital Student Dashboard &amp; LMS
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="grid gap-2.5 text-sm text-slate-600 sm:grid-cols-2">
                  {[
                    'Recorded video lectures',
                    'Live class integration',
                    'Downloadable PDF notes',
                    'Assignment submissions',
                    'Online quizzes & tests',
                    'Progress tracking',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-royal" /> {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/online-learning" className="btn-primary !py-2.5 !text-xs">
                    Explore Online Platform <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link to="/login" className="btn-outline-navy !py-2.5 !text-xs">
                    Student Login
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Offline Card */}
            <motion.div {...fadeUp} className="card-surface overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/offline-classroom.jpg"
                  alt="Senger Learning Academy modern offline classroom"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <span className="badge-gold-dark">Offline Campus</span>
                  <h3 className="mt-1.5 font-display text-xl font-bold">
                    Focused Classroom Learning
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="grid gap-2.5 text-sm text-slate-600 sm:grid-cols-2">
                  {[
                    'Structured batch schedules',
                    'Hindi & English Medium',
                    'Direct teacher interaction',
                    'Speaking practice circles',
                    'Guided coding lab sessions',
                    'Parent counselling support',
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" /> {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/offline-learning" className="btn-gold !py-2.5 !text-xs">
                    Join Our Offline Classes <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link to="/contact" className="btn-outline-navy !py-2.5 !text-xs">
                    Offline Enquiry
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Your Educator - Rohit Senger */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-grid-navy opacity-35" aria-hidden="true" />
        <div className="container-sla relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div {...fadeUp} className="lg:col-span-5">
              <EducatorAvatar />
            </motion.div>
            <motion.div {...fadeUp} className="lg:col-span-7">
              <span className="badge-gold-dark">Founder &amp; Main Educator</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                Meet Your Educator – {SITE.founder}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Senger Learning Academy was founded by <strong className="text-white">Rohit Senger</strong>{' '}
                with a clear educational purpose: make foundational academics, practical English
                communication, and modern technology skills approachable, structured, and genuinely
                meaningful for learners in both Hindi and English mediums.
              </p>

              <blockquote className="mt-6 rounded-2xl border border-gold/30 bg-white/5 p-6 backdrop-blur-sm">
                <MessageSquareQuote className="h-7 w-7 text-gold" />
                <p className="mt-3 font-serif text-lg italic leading-relaxed text-gold-100 sm:text-xl">
                  “{SITE.quote}”
                </p>
                <footer className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-300">
                  — {SITE.founder}, Founder, {SITE.name}
                </footer>
              </blockquote>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { title: 'School Academics', sub: 'Class 1–12 Foundations' },
                  { title: 'Communication', sub: 'Spoken English & Confidence' },
                  { title: 'Tech & Data', sub: 'Programming, MERN & Data Engg.' },
                ].map((area) => (
                  <div
                    key={area.title}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div className="font-display text-sm font-bold text-white">{area.title}</div>
                    <div className="mt-0.5 text-xs text-slate-300">{area.sub}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/educator" className="btn-gold">
                  Read Full Educator Profile <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/about" className="btn-outline-light">
                  Academy Vision &amp; Mission
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Admission Section */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container-sla">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <motion.div {...fadeUp} className="lg:col-span-5">
              <span className="badge-gold">Admissions Open</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
                Start Your Learning Journey With Clarity
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Have questions about Class 1–12 subjects, Hindi or English medium batches, Spoken
                English levels, or Data Engineering &amp; MERN tracks? Reach out directly for honest
                guidance.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  'Clear syllabus and batch timing walkthrough',
                  'Guidance on choosing Online vs Offline mode',
                  'Honest assessment of starting level (school, English, or coding)',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-7">
              <EnquiryForm compact />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
