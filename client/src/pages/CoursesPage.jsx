import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Code2, Database, Loader2, MessagesSquare, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { apiRequest } from '../lib/api';

const CATEGORIES = [
  { key: 'all', label: 'All Programs' },
  { key: 'school', label: 'School (1–12)' },
  { key: 'english', label: 'English Communication' },
  { key: 'technology', label: 'Technology' },
  { key: 'data-engineering', label: 'Data Engineering' },
];

const FALLBACK_CATALOG = [
  {
    _id: 'school-1-5',
    title: 'Class 1 to Class 5 — Primary Foundation',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Primary',
    description: 'Strong foundation in Mathematics, Languages, EVS, and reading/writing habits.',
    link: '/school-education',
  },
  {
    _id: 'school-6-8',
    title: 'Class 6 to Class 8 — Middle School',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Middle',
    description: 'Structured subject-wise teaching in Maths, Science, Social Science, English & Hindi.',
    link: '/school-education',
  },
  {
    _id: 'school-9-10',
    title: 'Class 9 and Class 10 — Board Preparation',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Secondary',
    description: 'Comprehensive board syllabus, weekly tests, notes, and mock examinations.',
    link: '/school-education',
  },
  {
    _id: 'school-11-12',
    title: 'Class 11 and Class 12 — Sci / Com / Arts',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Senior Secondary',
    description: 'Stream-focused mentoring across Science, Commerce, and Arts.',
    link: '/school-education',
  },
  {
    _id: 'eng-spoken',
    title: 'Spoken English & Fluency Program',
    category: 'english',
    medium: 'Bilingual Guided',
    mode: 'Online & Offline',
    level: 'Beginner – Advanced',
    description: 'Basic English, grammar, vocabulary, real-life conversation practice, and fluency labs.',
    link: '/english-communication',
  },
  {
    _id: 'eng-prof',
    title: 'Public Speaking & Interview Preparation',
    category: 'english',
    medium: 'English + Guidance',
    mode: 'Online & Offline',
    level: 'Intermediate – Advanced',
    description: 'Personality development, group discussions, workplace emails, and mock interviews.',
    link: '/english-communication',
  },
  {
    _id: 'tech-prog',
    title: 'Programming Fundamentals (C, C++, Java, Python)',
    category: 'technology',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Beginner – Intermediate',
    description: 'Core programming logic, OOP principles, problem-solving, and structured coding labs.',
    link: '/technology-courses',
  },
  {
    _id: 'tech-mern',
    title: 'Full-Stack MERN Web Development',
    category: 'technology',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Beginner – Job Ready',
    description: 'HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB & real projects.',
    link: '/technology-courses',
  },
  {
    _id: 'tech-de',
    title: 'Data Engineering Complete Track',
    category: 'data-engineering',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Intermediate – Career Track',
    description: 'Python, SQL, Advanced SQL, Data Warehousing, ETL/ELT, Hadoop, Spark & Cloud (AWS/Azure).',
    link: '/data-engineering',
  },
];

function categoryIcon(category) {
  if (category === 'school') return BookOpen;
  if (category === 'english') return MessagesSquare;
  if (category === 'data-engineering') return Database;
  return Code2;
}

function defaultLink(category) {
  if (category === 'school') return '/school-education';
  if (category === 'english') return '/english-communication';
  if (category === 'data-engineering') return '/data-engineering';
  return '/technology-courses';
}

export default function CoursesPage() {
  const [courses, setCourses] = useState(FALLBACK_CATALOG);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let mounted = true;
    apiRequest('/courses')
      .then((res) => {
        if (mounted && Array.isArray(res?.courses) && res.courses.length > 0) {
          setCourses(res.courses);
        }
      })
      .catch(() => {
        // Keep static catalog cleanly when backend server isn't started yet
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = courses.filter((c) => {
    const matchCat = activeCat === 'all' || c.category === activeCat;
    const matchQuery =
      !query.trim() ||
      `${c.title} ${c.description} ${c.medium} ${c.level}`.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <>
      <SEO
        title="Our Courses"
        description="Explore all Senger Learning Academy courses: School Class 1–12 (Hindi & English Medium), English Communication, Programming, Full-Stack MERN, and Data Engineering."
      />
      <PageHeader
        eyebrow="Academic & Skill Catalog"
        title="Explore Our Courses"
        subtitle="Filter by program category or search for a subject, medium, or technology track offered online and offline at SLA."
        breadcrumbs={[{ label: 'Our Courses' }]}
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container-sla">
          {/* Filters */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCat(cat.key)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    activeCat === cat.key
                      ? 'bg-navy text-white shadow-soft'
                      : 'border border-slate-200 bg-white text-ink hover:border-royal/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or topics..."
                className="input-sla !pl-10"
              />
            </div>
          </div>

          {loading ? (
            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-royal" /> Loading latest course catalog...
            </div>
          ) : null}

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => {
              const Icon = categoryIcon(course.category);
              return (
                <article key={course._id || course.slug} className="card-surface card-hover flex flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="badge-royal !text-[11px]">{course.level || 'All Levels'}</span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-navy">{course.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1">
                      {course.medium || 'Hindi & English'}
                    </span>
                    <span className="rounded-lg bg-gold-50 px-2.5 py-1 text-gold-700">
                      {course.mode || 'Online & Offline'}
                    </span>
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 mt-5">
                    <Link
                      to={course.link || defaultLink(course.category)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:text-navy"
                    >
                      Program Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/register"
                      className="rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-royal"
                    >
                      Enroll
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="card-surface mt-8 p-10 text-center text-sm text-slate-600">
              No courses matched your search. Try another keyword or switch back to{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveCat('all');
                  setQuery('');
                }}
                className="font-semibold text-royal underline"
              >
                All Programs
              </button>
              .
            </div>
          )}
        </div>
      </section>
    </>
  );
}
