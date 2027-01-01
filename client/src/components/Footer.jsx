import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { getWhatsAppUrl, SITE } from '../config/site';

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-sla py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-300/90">
              {SITE.tagline} Founded and taught by{' '}
              <span className="font-semibold text-white">{SITE.founder}</span>, delivering structured
              Online and Offline education from School Class 1–12 to English Communication and Data
              Engineering.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/90 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a
                href={`tel:${SITE.phoneHref}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                <Phone className="h-3.5 w-3.5 text-gold" /> Call Now
              </a>
            </div>
          </div>

          {/* Education Programs */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-200">
              Education Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/school-education" className="transition hover:text-white">
                  School Education (Class 1–12)
                </Link>
              </li>
              <li>
                <Link to="/hindi-medium" className="transition hover:text-white">
                  Hindi Medium Classes
                </Link>
              </li>
              <li>
                <Link to="/english-medium" className="transition hover:text-white">
                  English Medium Classes
                </Link>
              </li>
              <li>
                <Link to="/english-communication" className="transition hover:text-white">
                  English Communication Skills
                </Link>
              </li>
              <li>
                <Link to="/technology-courses" className="transition hover:text-white">
                  Technology & MERN Stack
                </Link>
              </li>
              <li>
                <Link to="/data-engineering" className="transition hover:text-white">
                  Data Engineering Track
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-200">
              Academy & Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/educator" className="transition hover:text-white">
                  Meet Rohit Senger
                </Link>
              </li>
              <li>
                <Link to="/online-learning" className="transition hover:text-white">
                  Online Learning Platform
                </Link>
              </li>
              <li>
                <Link to="/offline-learning" className="transition hover:text-white">
                  Offline Classroom Learning
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-white">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-white">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-200">
              Contact & Admissions
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-slate-300/90">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${SITE.phoneHref}`} className="transition hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${SITE.email}`} className="break-all transition hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <Link to="/contact" className="btn-gold !w-full !py-2.5 !text-xs">
                Submit Admission Enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-950">
        <div className="container-sla flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name} ({SITE.shortName}). All rights reserved.
          </p>
          <p>
            Founded &amp; Mentored by <span className="text-slate-200">{SITE.founder}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
