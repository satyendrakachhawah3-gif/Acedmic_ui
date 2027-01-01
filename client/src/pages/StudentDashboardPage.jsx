import { useCallback, useEffect, useState } from 'react';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  Loader2,
  LogOut,
  PlayCircle,
  Plus,
  Radio,
  User,
} from 'lucide-react';
import SEO from '../components/SEO';
import { apiRequest } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function StudentDashboardPage() {
  const { user, logout, refreshUser } = useAuth();
  const [tab, setTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeCourse, setActiveCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState('');
  const [error, setError] = useState('');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    mobileNumber: user?.mobileNumber || '',
    medium: user?.medium || 'English Medium',
    learningMode: user?.learningMode || 'Online',
  });
  const [assignmentText, setAssignmentText] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [coursesRes, enrollRes, notifRes] = await Promise.all([
        apiRequest('/courses'),
        apiRequest('/enrollments/my'),
        apiRequest('/student/notifications'),
      ]);
      setCourses(coursesRes.courses || []);
      const myEnrollments = enrollRes.enrollments || [];
      setEnrollments(myEnrollments);
      setNotifications(notifRes.notifications || []);
      if (myEnrollments.length > 0 && !activeCourse) {
        setActiveCourse(myEnrollments[0].course);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [activeCourse]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flash = (msg) => {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(''), 3500);
  };

  const handleEnroll = async (courseId) => {
    setError('');
    try {
      await apiRequest('/enrollments', {
        method: 'POST',
        body: JSON.stringify({ courseId, mode: user?.learningMode || 'Online' }),
      });
      flash('Successfully enrolled in the course!');
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleLesson = async (enrollment, lessonId) => {
    const completed = enrollment.completedLessons || [];
    const exists = completed.includes(lessonId);
    const updated = exists ? completed.filter((id) => id !== lessonId) : [...completed, lessonId];
    const totalLessons = enrollment.course?.lessons?.length || 1;
    const progressPercent = Math.min(100, Math.round((updated.length / totalLessons) * 100));

    try {
      await apiRequest(`/enrollments/${enrollment._id}/progress`, {
        method: 'PATCH',
        body: JSON.stringify({ completedLessons: updated, progressPercent }),
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentText.trim() || !activeCourse) return;
    try {
      await apiRequest('/student/assignments', {
        method: 'POST',
        body: JSON.stringify({
          courseId: activeCourse._id,
          title: `${activeCourse.title} — Practice Submission`,
          response: assignmentText.trim(),
        }),
      });
      setAssignmentText('');
      flash('Assignment submitted successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify(profileForm),
      });
      await refreshUser();
      flash('Profile updated successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  const enrolledIds = new Set(enrollments.map((e) => e.course?._id));
  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((acc, e) => acc + (e.progressPercent || 0), 0) / enrollments.length)
      : 0;
  const activeEnrollment = enrollments.find((e) => e.course?._id === activeCourse?._id);

  return (
    <>
      <SEO title="Student Dashboard" description="Manage your enrolled Senger Learning Academy courses, recorded lessons, PDF notes, assignments, and progress." />
      <div className="min-h-screen bg-slate-50 pt-24 pb-16">
        <div className="container-sla">
          {/* Top Greeting Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-navy p-6 text-white shadow-card sm:flex-row sm:items-center sm:p-8">
            <div>
              <span className="badge-gold-dark !text-[10px]">Student LMS Dashboard</span>
              <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                Welcome, {user?.name || 'Student'}
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                {user?.medium || 'English Medium'} · {user?.learningMode || 'Online'} Learning
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-center">
                <div className="font-display text-xl font-extrabold text-gold">{enrollments.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-300">Enrolled</div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-center">
                <div className="font-display text-xl font-extrabold text-white">{avgProgress}%</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-300">Avg Progress</div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>

          {actionMsg && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {actionMsg}
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: 'courses', label: 'My Courses & Lessons', icon: BookOpen },
              { id: 'catalog', label: 'Enroll in Courses', icon: Plus },
              { id: 'assignments', label: 'Assignments & Tests', icon: ClipboardList },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'profile', label: 'My Profile', icon: User },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    tab === item.id
                      ? 'bg-royal text-white shadow-soft'
                      : 'border border-slate-200 bg-white text-ink hover:border-royal/40'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin text-royal" /> Loading your dashboard...
            </div>
          ) : (
            <div className="mt-6">
              {tab === 'courses' && (
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Enrolled Courses List */}
                  <div className="space-y-3 lg:col-span-4">
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                      Your Enrolled Courses
                    </h2>
                    {enrollments.length === 0 ? (
                      <div className="card-surface p-6 text-sm text-slate-600">
                        You haven’t enrolled in a course yet. Click{' '}
                        <button
                          type="button"
                          onClick={() => setTab('catalog')}
                          className="font-semibold text-royal underline"
                        >
                          Enroll in Courses
                        </button>{' '}
                        to get started.
                      </div>
                    ) : (
                      enrollments.map((enr) => {
                        const selected = activeCourse?._id === enr.course?._id;
                        return (
                          <button
                            key={enr._id}
                            type="button"
                            onClick={() => setActiveCourse(enr.course)}
                            className={`w-full rounded-2xl border p-4 text-left transition ${
                              selected
                                ? 'border-royal bg-white shadow-card ring-1 ring-royal/20'
                                : 'border-slate-200 bg-white hover:border-royal/40'
                            }`}
                          >
                            <div className="font-display text-sm font-bold text-navy">
                              {enr.course?.title}
                            </div>
                            <div className="mt-1 text-xs text-slate-500">
                              {enr.course?.medium} · {enr.mode}
                            </div>
                            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-royal transition-all"
                                style={{ width: `${enr.progressPercent || 0}%` }}
                              />
                            </div>
                            <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-500">
                              <span>Progress</span>
                              <span className="text-navy font-semibold">{enr.progressPercent || 0}%</span>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Active Course Chapters / Notes / Live */}
                  <div className="lg:col-span-8">
                    {activeCourse && activeEnrollment ? (
                      <div className="card-surface p-6 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                          <div>
                            <span className="badge-royal !text-[10px]">{activeCourse.level}</span>
                            <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                              {activeCourse.title}
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">{activeCourse.description}</p>
                          </div>
                          {activeCourse.liveClassUrl && (
                            <a
                              href={activeCourse.liveClassUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-gold !py-2 !text-xs"
                            >
                              <Radio className="h-3.5 w-3.5" /> Join Live Class
                            </a>
                          )}
                        </div>

                        <h3 className="mt-5 font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                          Chapters, Lectures &amp; PDF Resources
                        </h3>

                        <div className="mt-3 space-y-2.5">
                          {(activeCourse.lessons || []).length === 0 ? (
                            <p className="text-sm text-slate-500">
                              Lessons and PDF notes will appear here as your educator publishes them.
                            </p>
                          ) : (
                            activeCourse.lessons.map((lesson) => {
                              const done = (activeEnrollment.completedLessons || []).includes(lesson._id);
                              return (
                                <div
                                  key={lesson._id}
                                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                                >
                                  <div className="flex items-start gap-3">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleLesson(activeEnrollment, lesson._id)}
                                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                                        done
                                          ? 'border-emerald-500 bg-emerald-500 text-white'
                                          : 'border-slate-300 bg-white text-transparent hover:border-royal'
                                      }`}
                                      title="Mark lesson complete"
                                    >
                                      <CheckCircle2 className="h-4 w-4" />
                                    </button>
                                    <div>
                                      <div className="font-display text-sm font-bold text-navy">
                                        {lesson.title}
                                      </div>
                                      <div className="text-xs text-slate-500">
                                        {lesson.chapter || 'Core Module'} · {lesson.duration || 'Self-paced'}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex flex-wrap gap-2 pl-9 sm:pl-0">
                                    {lesson.videoUrl && (
                                      <a
                                        href={lesson.videoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 rounded-lg bg-royal-50 px-3 py-1.5 text-xs font-semibold text-royal hover:bg-royal-100"
                                      >
                                        <PlayCircle className="h-3.5 w-3.5" /> Lecture
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                    )}
                                    {lesson.notesUrl && (
                                      <a
                                        href={lesson.notesUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 rounded-lg bg-gold-50 px-3 py-1.5 text-xs font-semibold text-gold-700 hover:bg-gold-100"
                                      >
                                        <Download className="h-3.5 w-3.5" /> PDF Notes
                                      </a>
                                    )}
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="card-surface p-10 text-center text-sm text-slate-600">
                        Select an enrolled course to view chapters, video lectures, and PDF notes.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {tab === 'catalog' && (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {courses.map((course) => {
                    const isEnrolled = enrolledIds.has(course._id);
                    return (
                      <div key={course._id} className="card-surface flex flex-col p-6">
                        <span className="badge-royal !w-fit !text-[10px]">{course.level}</span>
                        <h3 className="mt-3 font-display text-lg font-bold text-navy">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {course.description}
                        </p>
                        <div className="mt-3 text-xs text-slate-500">
                          {course.medium} · {course.mode}
                        </div>
                        <div className="mt-auto pt-5">
                          {isEnrolled ? (
                            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                              <CheckCircle2 className="h-4 w-4" /> Enrolled
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleEnroll(course._id)}
                              className="btn-primary w-full !py-2 !text-xs"
                            >
                              Enroll Now
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {tab === 'assignments' && (
                <div className="card-surface max-w-2xl p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-navy">
                    Submit Course Assignment
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Share your answer text or cloud link (Google Drive / GitHub) for your active
                    course.
                  </p>
                  {activeCourse ? (
                    <form onSubmit={handleAssignmentSubmit} className="mt-5 space-y-4">
                      <div className="rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-semibold text-navy">
                        Active Course: {activeCourse.title}
                      </div>
                      <textarea
                        rows={5}
                        required
                        value={assignmentText}
                        onChange={(e) => setAssignmentText(e.target.value)}
                        placeholder="Paste your written solution, SQL query, or repository/document link..."
                        className="input-sla"
                      />
                      <button type="submit" className="btn-primary !py-2.5 !text-xs">
                        Submit Assignment
                      </button>
                    </form>
                  ) : (
                    <p className="mt-4 text-sm text-slate-500">
                      Enroll in a course first to submit assignments.
                    </p>
                  )}
                </div>
              )}

              {tab === 'notifications' && (
                <div className="space-y-3 max-w-2xl">
                  {notifications.length === 0 ? (
                    <div className="card-surface p-6 text-sm text-slate-500">
                      No new notifications right now.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="card-surface flex items-start gap-3 p-5">
                        <Bell className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                        <div>
                          <div className="font-display text-sm font-bold text-navy">{n.title}</div>
                          <p className="mt-1 text-xs text-slate-600">{n.message}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {tab === 'profile' && (
                <form onSubmit={handleProfileSave} className="card-surface max-w-xl p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-xl font-bold text-navy">Student Profile</h2>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Full Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                      className="input-sla"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Email</label>
                    <input type="email" disabled value={user?.email || ''} className="input-sla bg-slate-50" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Mobile Number</label>
                    <input
                      type="tel"
                      value={profileForm.mobileNumber}
                      onChange={(e) => setProfileForm((p) => ({ ...p, mobileNumber: e.target.value }))}
                      className="input-sla"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy">Medium</label>
                      <select
                        value={profileForm.medium}
                        onChange={(e) => setProfileForm((p) => ({ ...p, medium: e.target.value }))}
                        className="input-sla"
                      >
                        <option value="English Medium">English Medium</option>
                        <option value="Hindi Medium">Hindi Medium</option>
                        <option value="Bilingual">Bilingual</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy">Mode</label>
                      <select
                        value={profileForm.learningMode}
                        onChange={(e) => setProfileForm((p) => ({ ...p, learningMode: e.target.value }))}
                        className="input-sla"
                      >
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary !py-2.5 !text-xs">
                    Save Changes
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
