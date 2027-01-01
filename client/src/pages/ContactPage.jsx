import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import { getWhatsAppUrl, SITE } from '../config/site';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us & Admission Enquiry"
        description="Contact Senger Learning Academy (SLA) for Class 1–12, Hindi/English Medium, Spoken English, Programming, MERN Stack, and Data Engineering admissions."
      />
      <PageHeader
        eyebrow="Admissions & Support"
        title="Contact Senger Learning Academy"
        subtitle="Reach out for online or offline admissions, batch timings, syllabus walkthroughs, or counselling guidance."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-sla">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="card-surface p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-navy">Direct Contact Options</h2>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Call Now
                    </div>
                    <a
                      href={`tel:${SITE.phoneHref}`}
                      className="text-sm font-bold text-navy hover:text-royal"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      WhatsApp Enquiry
                    </div>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-emerald-700 hover:underline"
                    >
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Email Contact
                    </div>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="break-all text-sm font-bold text-navy hover:text-royal"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Institute Address
                    </div>
                    <p className="text-sm text-slate-600">{SITE.address}</p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                {SITE.mapsEmbedUrl ? (
                  <iframe
                    title="SLA Campus Map"
                    src={SITE.mapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-8 w-8 text-royal" />
                    <p className="mt-2 font-display text-sm font-bold text-navy">
                      Google Maps Location Placeholder
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-slate-500">
                      Add your Google Maps embed URL in{' '}
                      <code className="text-navy">VITE_MAPS_EMBED_URL</code> to show your campus pin.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm title="Send an Admission or Counselling Enquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
