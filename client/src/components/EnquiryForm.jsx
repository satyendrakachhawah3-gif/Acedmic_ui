import { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { DEFAULT_COURSE_OPTIONS } from '../data/catalog';
import { getWhatsAppUrl } from '../config/site';

export default function EnquiryForm({
  defaultCourse = '',
  defaultMode = 'Online',
  defaultMedium = 'English Medium',
  compact = false,
  title = 'Admission & Counselling Enquiry',
}) {
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    mobileNumber: '',
    email: '',
    course: defaultCourse || DEFAULT_COURSE_OPTIONS[0],
    medium: defaultMedium,
    learningMode: defaultMode,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.studentName.trim()) return 'Please enter the student name.';
    if (!/^[+\d\s-]{10,15}$/.test(form.mobileNumber.trim())) {
      return 'Please enter a valid 10–15 digit mobile number.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const validationErr = validate();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest('/enquiries', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText = `Hello Senger Learning Academy, I submitted an enquiry for ${form.studentName} (${form.course}, ${form.medium}, ${form.learningMode}).`;
    return (
      <div className="card-surface p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-navy">
          Enquiry Received Successfully
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you, <span className="font-semibold text-navy">{form.studentName}</span>. Our
          academic team will contact you shortly regarding{' '}
          <span className="font-medium text-navy">{form.course}</span> ({form.learningMode}).
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm((prev) => ({ ...prev, studentName: '', parentName: '', mobileNumber: '', email: '', message: '' }));
            }}
            className="btn-outline-navy !py-2.5"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`card-surface ${compact ? 'p-6' : 'p-6 sm:p-8'}`} noValidate>
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">
          Fill in your details and our team will guide you with batch timings, syllabus, and enrollment steps.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="studentName">
            Student Name *
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            required
            value={form.studentName}
            onChange={handleChange}
            placeholder="Full name of student"
            className="input-sla"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="parentName">
            Parent / Guardian Name
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            value={form.parentName}
            onChange={handleChange}
            placeholder="Parent or guardian name"
            className="input-sla"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="mobileNumber">
            Mobile Number *
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            required
            value={form.mobileNumber}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="input-sla"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@example.com"
            className="input-sla"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="course">
            Class / Course *
          </label>
          <select
            id="course"
            name="course"
            value={form.course}
            onChange={handleChange}
            className="input-sla"
          >
            {DEFAULT_COURSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="medium">
            Medium
          </label>
          <select
            id="medium"
            name="medium"
            value={form.medium}
            onChange={handleChange}
            className="input-sla"
          >
            <option value="English Medium">English Medium</option>
            <option value="Hindi Medium">Hindi Medium</option>
            <option value="Bilingual (Hindi + English)">Bilingual (Hindi + English)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="learningMode">
            Learning Mode
          </label>
          <select
            id="learningMode"
            name="learningMode"
            value={form.learningMode}
            onChange={handleChange}
            className="input-sla"
          >
            <option value="Online">Online Learning</option>
            <option value="Offline">Offline Classroom</option>
            <option value="Hybrid">Both Online &amp; Offline</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-navy" htmlFor="message">
            Message / Questions
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={handleChange}
            placeholder="Share preferred batch timing, subject focus, or any questions..."
            className="input-sla resize-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={submitting} className="btn-primary flex-1 sm:flex-none">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Submit Enquiry
            </>
          )}
        </button>
        <a
          href={getWhatsAppUrl(
            `Hello Senger Learning Academy, I am enquiring about ${form.course} (${form.medium}, ${form.learningMode}).`
          )}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
        </a>
      </div>
    </form>
  );
}
