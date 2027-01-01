import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';

const PROGRAM_LINKS = [
  { to: '/courses', label: 'All Courses Overview', desc: 'Complete SLA catalog' },
  { to: '/school-education', label: 'School Education (1–12)', desc: 'Primary to Senior Secondary' },
  { to: '/hindi-medium', label: 'Hindi Medium', desc: 'Clear Hindi-first academics' },
  { to: '/english-medium', label: 'English Medium', desc: 'Fluent English-first academics' },
  { to: '/english-communication', label: 'English Communication', desc: 'Spoken, grammar & soft skills' },
  { to: '/technology-courses', label: 'Technology Courses', desc: 'Programming & Full-Stack MERN' },
  { to: '/data-engineering', label: 'Data Engineering', desc: 'Python, SQL, Spark & Cloud' },
];

const MODE_LINKS = [
  { to: '/online-learning', label: 'Online Learning Platform', desc: 'Live & recorded LMS classes' },
  { to: '/offline-learning', label: 'Offline Classroom Learning', desc: 'In-person batches & labs' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navTextClass =
    scrolled || !isHome ? 'text-navy hover:text-royal' : 'text-slate-100 hover:text-gold-200';

  const headerClass =
    scrolled || !isHome
      ? 'bg-white/95 text-navy shadow-soft backdrop-blur-md border-b border-slate-200/80'
      : 'bg-navy/45 text-white backdrop-blur-md border-b border-white/10';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerClass}`}>
      <div className="container-sla flex h-16 items-center justify-between sm:h-[72px]">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo dark={!scrolled && isHome} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass} ${
                isActive ? 'text-gold font-semibold' : ''
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass} ${
                isActive ? 'text-gold font-semibold' : ''
              }`
            }
          >
            About
          </NavLink>

          {/* Programs dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('programs')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'programs' ? null : 'programs')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass}`}
            >
              Programs <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {openMenu === 'programs' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-card">
                    {PROGRAM_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 transition hover:bg-royal-50"
                      >
                        <div className="text-sm font-semibold text-navy">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Learning Modes dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('modes')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'modes' ? null : 'modes')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass}`}
            >
              Learning Modes <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {openMenu === 'modes' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-64 pt-2"
                >
                  <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-card">
                    {MODE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 transition hover:bg-royal-50"
                      >
                        <div className="text-sm font-semibold text-navy">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/educator"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass} ${
                isActive ? 'text-gold font-semibold' : ''
              }`
            }
          >
            Educator
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${navTextClass} ${
                isActive ? 'text-gold font-semibold' : ''
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal"
              >
                {isAdmin ? (
                  <ShieldCheck className="h-4 w-4 text-gold" />
                ) : (
                  <LayoutDashboard className="h-4 w-4 text-gold" />
                )}
                {isAdmin ? 'Admin Panel' : user?.name?.split(' ')[0] || 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                  scrolled || !isHome
                    ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                    : 'border-white/25 text-white hover:bg-white/15'
                }`}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  scrolled || !isHome
                    ? 'text-navy hover:bg-slate-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn-gold !px-4 !py-2 !text-xs"
              >
                <UserPlus className="h-3.5 w-3.5" /> Enroll Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden ${
            scrolled || !isHome ? 'text-navy hover:bg-slate-100' : 'text-white hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white text-navy shadow-xl lg:hidden"
          >
            <div className="container-sla max-h-[82vh] overflow-y-auto py-5 space-y-4">
              <div className="grid gap-1">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  About Us
                </Link>
                <Link
                  to="/educator"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Our Educator – Rohit Senger
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                >
                  Contact Us
                </Link>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Programs
                </div>
                <div className="grid gap-1">
                  {PROGRAM_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-royal-50 hover:text-royal"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Learning Modes
                </div>
                <div className="grid gap-1">
                  {MODE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-royal-50 hover:text-royal"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-slate-100 pt-4">
                {isAuthenticated ? (
                  <>
                    <Link
                      to={isAdmin ? '/admin' : '/dashboard'}
                      onClick={() => setMobileOpen(false)}
                      className="btn-primary w-full"
                    >
                      {isAdmin ? 'Admin Dashboard' : 'Student Dashboard'}
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="btn-outline-navy w-full"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="btn-outline-navy w-full"
                    >
                      Student / Admin Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="btn-gold w-full"
                    >
                      Enroll Now
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
