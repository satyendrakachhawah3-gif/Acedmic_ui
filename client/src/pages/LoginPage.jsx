import { useState } from 'react';
import { Loader2, LogIn, ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login({ email: email.trim(), password });
      if (redirectPath && !(redirectPath === '/admin' && user.role !== 'admin')) {
        navigate(redirectPath, { replace: true });
      } else {
        navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Student & Admin Login" description="Sign in to your Senger Learning Academy student or administrator portal." />
      <section className="flex min-h-[calc(100vh-4rem)] items-center bg-slate-50 pt-24 pb-16">
        <div className="container-sla">
          <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card md:grid-cols-12">
            {/* Left Info Panel */}
            <div className="relative flex flex-col justify-between bg-navy p-8 text-white md:col-span-5">
              <div className="absolute inset-0 bg-grid-navy opacity-35" aria-hidden="true" />
              <div className="relative z-10">
                <BrandLogo dark />
                <h1 className="mt-8 font-display text-2xl font-extrabold leading-tight">
                  Welcome Back to Your Learning Portal
                </h1>
                <p className="mt-3 text-sm text-slate-300">
                  Access enrolled courses, recorded lectures, downloadable PDF notes, live class
                  links, assignments, and progress tracking.
                </p>
              </div>
              <div className="relative z-10 mt-8 rounded-2xl border border-white/15 bg-white/5 p-4 text-xs text-slate-200">
                <div className="flex items-center gap-2 font-semibold text-gold-200">
                  <ShieldCheck className="h-4 w-4" /> Protected JWT Access
                </div>
                <p className="mt-1 text-slate-300">
                  Both student and authorized admin accounts sign in here and are routed to their
                  respective dashboards automatically.
                </p>
              </div>
            </div>

            {/* Right Login Form */}
            <div className="p-8 sm:p-10 md:col-span-7">
              <h2 className="font-display text-2xl font-bold text-navy">Sign In</h2>
              <p className="mt-1 text-sm text-slate-500">
                New to Senger Learning Academy?{' '}
                <Link to="/register" className="font-semibold text-royal hover:underline">
                  Register as a student
                </Link>
              </p>

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label htmlFor="login-email" className="mb-1.5 block text-xs font-semibold text-navy">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-sla"
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="mb-1.5 block text-xs font-semibold text-navy">
                    Password
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="input-sla"
                  />
                </div>

                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4" /> Sign In to Portal
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-xs text-slate-500">
                Need help accessing your account? Contact admissions via{' '}
                <Link to="/contact" className="font-semibold text-royal hover:underline">
                  Contact Us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
