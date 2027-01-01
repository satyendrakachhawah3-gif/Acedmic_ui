import { ArrowRight, Building2, CalendarClock, CheckCircle2, MapPin, Phone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import { OFFLINE_BATCHES } from '../data/catalog';
import { SITE } from '../config/site';

export default function OfflineLearningPage() {
  return (
    <>
      <SEO
        title="Offline Classroom Learning"
        description="Join Senger Learning Academy offline classroom batches for Class 1–12 (Hindi & English Medium), Spoken English, Programming, MERN, and Data Engineering."
      />
      <PageHeader
        eyebrow="Offline Campus Experience"
        title="Offline Classroom Learning"
        subtitle="Experience disciplined, face-to-face classroom guidance, live doubt resolution, speaking practice circles, and supervised coding labs with Rohit Senger."
        breadcrumbs={[{ label: 'Offline Learning' }]}
        actions={
          <a href="#offline-enquiry" className="btn-gold !py-2.5 !text-xs">
            Join Our Offline Classes <ArrowRight className="h-3.5 w-3.5" />
          </a>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="container-sla space-y-16">
          {/* Campus Photo Showcase */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-slate-200 shadow-card">
              <img
                src="/images/offline-classroom.jpg"
                alt="SLA offline classroom interior"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 grid gap-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-soft">
                <img
                  src="/images/english-comm.jpg"
                  alt="SLA speaking workshop and seminar space"
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="card-surface p-6 flex flex-col justify-between">
                <div>
                  <span className="badge-gold !text-[10px]">Campus Location</span>
                  <h2 className="mt-2 font-display text-lg font-bold text-navy flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-royal" /> Institute Address
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">{SITE.address}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={`tel:${SITE.phoneHref}`} className="btn-primary !py-2 !text-xs">
                    <Phone className="h-3.5 w-3.5" /> Call for Directions
                  </a>
                  <Link to="/educator" className="btn-outline-navy !py-2 !text-xs">
                    Educator Details
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Batch Schedule Table */}
          <div>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="badge-royal">Schedules &amp; Mediums</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  Offline Classroom Batches
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Exact batch slot availability is confirmed during counselling / admission.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-navy text-white">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Program</th>
                      <th className="px-5 py-3.5 font-semibold">Medium</th>
                      <th className="px-5 py-3.5 font-semibold">Schedule</th>
                      <th className="px-5 py-3.5 font-semibold">Timing Window</th>
                      <th className="px-5 py-3.5 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {OFFLINE_BATCHES.map((batch) => (
                      <tr key={batch.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-semibold text-navy">{batch.program}</td>
                        <td className="px-5 py-4 text-slate-600">{batch.medium}</td>
                        <td className="px-5 py-4 text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarClock className="h-3.5 w-3.5 text-royal" /> {batch.days}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-600">{batch.timing}</td>
                        <td className="px-5 py-4 text-right">
                          <a href="#offline-enquiry" className="text-xs font-bold text-royal hover:text-navy">
                            Register →
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Google Maps Placeholder + Enquiry Form */}
          <div id="offline-enquiry" className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-bold text-navy flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-gold-600" /> Why Classroom Learning at SLA
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {[
                    'Direct interaction with Rohit Senger & academic mentors',
                    'Hindi and English medium batch availability',
                    'Weekly classroom tests with paper feedback',
                    'Confidence-building speaking circles & group discussions',
                    'Dedicated parent counselling & progress reviews',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
                {SITE.mapsEmbedUrl ? (
                  <iframe
                    title="Senger Learning Academy Location Map"
                    src={SITE.mapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-60 flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-8 w-8 text-royal" />
                    <p className="mt-3 font-display text-sm font-bold text-navy">
                      Google Maps Integration Ready
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-slate-500">
                      Set <code className="text-navy">VITE_MAPS_EMBED_URL</code> in{' '}
                      <code className="text-navy">client/.env</code> to display the live campus map
                      pin here.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-gold-50 p-4 text-xs text-gold-700 border border-gold/30">
                <Users className="h-4 w-4 shrink-0" />
                Visit campus with parents for academic counselling before enrolling.
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultMode="Offline"
                title="Join Our Offline Classes — Batch Registration Enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
