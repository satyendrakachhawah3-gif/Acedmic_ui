import { useState } from 'react';
import { CheckCircle2, Loader2, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',
    medium: 'English Medium',
    learningMode: 'Online',
    studentClass: 'Class 9 and Class 10',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return setError('Please enter a valid email address.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters long.');
    }
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        mobileNumber: form.mobileNumber.trim(),
        password: form.password,
        medium: form.medium,
        learningMode: form.learningMode,
        studentClass: form.studentClass,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Student Registration" description="Create your student account at Senger Learning Academy (SLA) to enroll in online or offline courses." />
      <section className="flex min-h-[calc(100vh-4rem)] items-center bg-slate-50 pt-24 pb-16">
        <div className="container-sla">
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card md:grid-cols-12">
            {/* Left Info */}
            <div className="relative flex flex-col justify-between bg-navy p-8 text-white md:col-span-5">
              <div className="absolute inset-0 bg-grid-navy opacity-35" aria-hidden="true" />
              <div className="relative z-10">
                <BrandLogo dark />
                <h1 className="mt-8 font-display text-2xl font-extrabold leading-tight">
                  Start Learning With Senger Learning Academy
                </h1>
                <p className="mt-3 text-sm text-slate-300">
                  Register once to enroll in School (1–12), Spoken English, Programming, MERN Stack,
                  or Data Engineering courses.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                  {[
                    'Access chapter-wise lectures & PDF notes',
                    'Track progress and course completion',
                    'Submit assignments and take quizzes',
                    'Choose Hindi or English Medium',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative z-10 mt-8 text-xs text-slate-300">
                Already registered?{' '}
                <Link to="/login" className="font-semibold text-gold-200 underline">
                  Sign in here
                </Link>
              </div>
            </div>

            {/* Right Form */}
            <div className="p-8 sm:p-10 md:col-span-7">
              <h2 className="font-display text-2xl font-bold text-navy">Student Registration</h2>
              <p className="mt-1 text-sm text-slate-500">
                Create your personal SLA account in less than a minute.
              </p>

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
                <div className="sm:col-span-2">
                  <label htmlFor="reg-name" className="mb-1.5 block text-xs font-semibold text-navy">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter student full name"
                    className="input-sla"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="mb-1.5 block text-xs font-semibold text-navy">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    className="input-sla"
                  />
                </div>

                <div>
                  <label htmlFor="reg-phone" className="mb-1.5 block text-xs font-semibold text-navy">
                    Mobile Number
                  </label>
                  <input
                    id="reg-phone"
                    name="mobileNumber"
                    type="tel"
                    value={form.mobileNumber}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="input-sla"
                  />
                </div>

                <div>
                  <label htmlFor="reg-medium" className="mb-1.5 block text-xs font-semibold text-navy">
                    Preferred Medium
                  </label>
                  <select id="reg-medium" name="medium" value={form.medium} onChange={handleChange} className="input-sla">
                    <option value="English Medium">English Medium</option>
                    <option value="Hindi Medium">Hindi Medium</option>
                    <option value="Bilingual">Bilingual</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-mode" className="mb-1.5 block text-xs font-semibold text-navy">
                    Learning Mode
                  </label>
                  <select id="reg-mode" name="learningMode" value={form.learningMode} onChange={handleChange} className="input-sla">
                    <option value="Online">Online Learning</option>
                    <option value="Offline">Offline Classroom</option>
                    <option value="Hybrid">Both Online &amp; Offline</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-password" className="mb-1.5 block text-xs font-semibold text-navy">
                    Password *
                  </label>
                  <input
                    id="reg-password"
                    name="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    className="input-sla"
                  />
                </div>

                <div>
                  <label htmlFor="reg-confirm" className="mb-1.5 block text-xs font-semibold text-navy">
                    Confirm Password *
                  </label>
                  <input
                    id="reg-confirm"
                    name="confirmPassword"
                    type="password"
                    required
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    className="input-sla"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button type="submit" disabled={submitting} className="btn-gold w-full">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Creating Account...
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" /> Create Student Account
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
