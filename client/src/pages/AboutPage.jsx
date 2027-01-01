import { BookOpen, Compass, ShieldCheck, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { SITE } from '../config/site';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Senger Learning Academy (SLA), founded by Rohit Senger — our vision, mission, bilingual teaching model, and commitment to student clarity and confidence."
      />
      <PageHeader
        eyebrow="About SLA"
        title="About Senger Learning Academy"
        subtitle="A student-first academy uniting strong school fundamentals, practical English communication, and modern technology education under one roof."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="badge-royal">Who We Are</span>
              <h2 className="font-display text-3xl font-extrabold text-navy">
                Built on Clarity, Discipline &amp; Practical Skill-Building
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                <strong className="text-navy">{SITE.name} ({SITE.shortName})</strong> is an
                educational institute founded and led by{' '}
                <strong className="text-navy">{SITE.founder}</strong>. We provide structured{' '}
                <strong>online and offline education</strong> spanning Class 1–12 school academics
                (Hindi and English Medium), English communication &amp; personality development, and
                industry-relevant technology programs including Programming, Full-Stack MERN Web
                Development, and Data Engineering.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our goal is straightforward: remove confusion, teach every concept from the ground
                up, and equip learners with the communication and technical skills required to grow
                with genuine confidence.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/educator" className="btn-primary !py-2.5 !text-xs">
                  Meet Rohit Senger
                </Link>
                <Link to="/courses" className="btn-outline-navy !py-2.5 !text-xs">
                  Browse All Programs
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <img
                  src="/images/offline-classroom.jpg"
                  alt="Modern classroom environment at Senger Learning Academy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="card-surface p-8 border-t-4 border-t-royal">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-50 text-royal">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To deliver accessible, conceptually clear, and well-structured education across
                Hindi and English mediums — combining disciplined offline classroom mentoring with
                flexible online digital learning tools so every learner can progress steadily.
              </p>
            </div>
            <div className="card-surface p-8 border-t-4 border-t-gold">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To nurture independent thinkers, articulate communicators, and capable technology
                builders who carry strong academic values and real-world skills into higher
                education and modern careers.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl text-center">
              What Defines the SLA Approach
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: BookOpen,
                  title: 'Concept-First Teaching',
                  text: 'We prioritize deep understanding over rote memorization, pairing clear explanations with practice sheets and weekly assessments.',
                },
                {
                  icon: Users,
                  title: 'Bilingual Accessibility',
                  text: 'Students choose Hindi Medium or English Medium seamlessly, ensuring language never becomes a barrier to grasping complex concepts.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Honest Academic Guidance',
                  text: 'We focus on verified progress, steady habits, and transparent communication with students and parents — without exaggerated promises.',
                },
              ].map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="card-surface p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{val.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.text}</p>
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
