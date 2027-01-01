import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  Loader2,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import { apiRequest } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState({ courses: [], students: [], enquiries: [], batches: [], enrollments: [] });
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'All Levels',
    description: '',
    liveClassUrl: '',
  });
  const [lessonForm, setLessonForm] = useState({
    courseId: '',
    chapter: '',
    title: '',
    duration: '40 min',
    videoUrl: '',
    notesUrl: '',
  });
  const [batchForm, setBatchForm] = useState({
    name: '',
    program: '',
    medium: 'Hindi & English Medium',
    mode: 'Offline',
    days: 'Mon – Sat',
    timing: '',
  });

  const loadAdmin = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/admin/overview');
      setOverview(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdmin();
  }, [loadAdmin]);

  const flash = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(''), 3500);
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/courses', {
        method: 'POST',
        body: JSON.stringify(newCourse),
      });
      setNewCourse({
        title: '',
        category: 'school',
        medium: 'Hindi & English Medium',
        mode: 'Online & Offline',
        level: 'All Levels',
        description: '',
        liveClassUrl: '',
      });
      flash('Course added successfully.');
      loadAdmin();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteCourse = async (id) => {
    try {
      await apiRequest(`/courses/${id}`, { method: 'DELETE' });
      flash('Course deleted.');
      loadAdmin();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    if (!lessonForm.courseId) return setError('Please select a course first.');
    try {
      await apiRequest(`/courses/${lessonForm.courseId}/lessons`, {
        method: 'POST',
        body: JSON.stringify(lessonForm),
      });
      setLessonForm({ courseId: '', chapter: '', title: '', duration: '40 min', videoUrl: '', notesUrl: '' });
      flash('Video lecture & PDF note added to course.');
      loadAdmin();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEnquiryStatus = async (id, status) => {
    try {
      await apiRequest(`/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      flash('Enquiry status updated.');
      loadAdmin();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/batches', {
        method: 'POST',
        body: JSON.stringify(batchForm),
      });
      setBatchForm({ name: '', program: '', medium: 'Hindi & English Medium', mode: 'Offline', days: 'Mon – Sat', timing: '' });
      flash('Batch schedule created.');
      loadAdmin();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <SEO title="Admin Dashboard" description="Secure administration panel for Senger Learning Academy." />
      <div className="min-h-screen bg-slate-50 pt-24 pb-16">
        <div className="container-sla">
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-navy p-6 text-white shadow-card sm:flex-row sm:items-center sm:p-8">
            <div>
              <span className="badge-gold-dark !text-[10px]">
                <ShieldCheck className="h-3.5 w-3.5" /> Authorized Admin Panel
              </span>
              <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                SLA Administration Center
              </h1>
              <p className="mt-1 text-sm text-slate-300">Signed in as {user?.name} ({user?.email})</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>

          {msg && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {msg}
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Overview', icon: ShieldCheck },
              { id: 'courses', label: 'Courses & Lectures', icon: BookOpen },
              { id: 'students', label: 'Students & Progress', icon: Users },
              { id: 'enquiries', label: 'Enquiries', icon: Mail },
              { id: 'batches', label: 'Batches & Schedules', icon: CalendarClock },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    tab === t.id
                      ? 'bg-royal text-white shadow-soft'
                      : 'border border-slate-200 bg-white text-ink hover:border-royal/40'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin text-royal" /> Loading admin workspace...
            </div>
          ) : (
            <div className="mt-6">
              {tab === 'overview' && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'Active Courses', value: overview.courses.length, color: 'text-royal' },
                    { label: 'Registered Students', value: overview.students.length, color: 'text-navy' },
                    { label: 'Admissions / Enquiries', value: overview.enquiries.length, color: 'text-gold-600' },
                    { label: 'Active Batches', value: overview.batches.length, color: 'text-emerald-600' },
                  ].map((stat) => (
                    <div key={stat.label} className="card-surface p-6">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {stat.label}
                      </div>
                      <div className={`mt-2 font-display text-4xl font-extrabold ${stat.color}`}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'courses' && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-5">
                    <form onSubmit={handleCreateCourse} className="card-surface p-6 space-y-3">
                      <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
                        <Plus className="h-5 w-5 text-royal" /> Add New Course
                      </h2>
                      <input
                        required
                        placeholder="Course Title"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse((p) => ({ ...p, title: e.target.value }))}
                        className="input-sla"
                      />
                      <div className="grid gap-3 sm:grid-cols-2">
                        <select
                          value={newCourse.category}
                          onChange={(e) => setNewCourse((p) => ({ ...p, category: e.target.value }))}
                          className="input-sla"
                        >
                          <option value="school">School (1–12)</option>
                          <option value="english">English Communication</option>
                          <option value="technology">Technology</option>
                          <option value="data-engineering">Data Engineering</option>
                        </select>
                        <input
                          placeholder="Level (e.g. Beginner)"
                          value={newCourse.level}
                          onChange={(e) => setNewCourse((p) => ({ ...p, level: e.target.value }))}
                          className="input-sla"
                        />
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          placeholder="Medium"
                          value={newCourse.medium}
                          onChange={(e) => setNewCourse((p) => ({ ...p, medium: e.target.value }))}
                          className="input-sla"
                        />
                        <input
                          placeholder="Mode"
                          value={newCourse.mode}
                          onChange={(e) => setNewCourse((p) => ({ ...p, mode: e.target.value }))}
                          className="input-sla"
                        />
                      </div>
                      <input
                        placeholder="Live Class Link (optional URL)"
                        value={newCourse.liveClassUrl}
                        onChange={(e) => setNewCourse((p) => ({ ...p, liveClassUrl: e.target.value }))}
                        className="input-sla"
                      />
                      <textarea
                        rows={3}
                        required
                        placeholder="Short course description"
                        value={newCourse.description}
                        onChange={(e) => setNewCourse((p) => ({ ...p, description: e.target.value }))}
                        className="input-sla"
                      />
                      <button type="submit" className="btn-primary w-full !py-2.5 !text-xs">
                        Publish Course
                      </button>
                    </form>

                    <form onSubmit={handleAddLesson} className="card-surface p-6 space-y-3">
                      <h2 className="font-display text-lg font-bold text-navy">
                        Upload Lecture &amp; PDF Note Link
                      </h2>
                      <select
                        required
                        value={lessonForm.courseId}
                        onChange={(e) => setLessonForm((p) => ({ ...p, courseId: e.target.value }))}
                        className="input-sla"
                      >
                        <option value="">Select Course</option>
                        {overview.courses.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                      <input
                        required
                        placeholder="Chapter Name"
                        value={lessonForm.chapter}
                        onChange={(e) => setLessonForm((p) => ({ ...p, chapter: e.target.value }))}
                        className="input-sla"
                      />
                      <input
                        required
                        placeholder="Lesson Title"
                        value={lessonForm.title}
                        onChange={(e) => setLessonForm((p) => ({ ...p, title: e.target.value }))}
                        className="input-sla"
                      />
                      <input
                        placeholder="Video URL (Cloudinary / Hosted MP4)"
                        value={lessonForm.videoUrl}
                        onChange={(e) => setLessonForm((p) => ({ ...p, videoUrl: e.target.value }))}
                        className="input-sla"
                      />
                      <input
                        placeholder="PDF Notes URL"
                        value={lessonForm.notesUrl}
                        onChange={(e) => setLessonForm((p) => ({ ...p, notesUrl: e.target.value }))}
                        className="input-sla"
                      />
                      <button type="submit" className="btn-gold w-full !py-2.5 !text-xs">
                        Attach Lesson to Course
                      </button>
                    </form>
                  </div>

                  <div className="space-y-3 lg:col-span-7">
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                      Published Courses ({overview.courses.length})
                    </h2>
                    {overview.courses.map((course) => (
                      <div key={course._id} className="card-surface flex items-start justify-between gap-4 p-5">
                        <div>
                          <span className="badge-royal !text-[10px]">{course.category}</span>
                          <h3 className="mt-2 font-display text-base font-bold text-navy">
                            {course.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {course.medium} · {course.mode} · {course.lessons?.length || 0} lessons
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCourse(course._id)}
                          className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                          title="Delete course"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'students' && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead className="bg-navy text-white">
                        <tr>
                          <th className="px-5 py-3.5">Student</th>
                          <th className="px-5 py-3.5">Email</th>
                          <th className="px-5 py-3.5">Medium</th>
                          <th className="px-5 py-3.5">Mode</th>
                          <th className="px-5 py-3.5">Enrollments</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {overview.students.map((s) => {
                          const count = overview.enrollments.filter(
                            (e) => String(e.student?._id || e.student) === String(s._id)
                          ).length;
                          return (
                            <tr key={s._id} className="hover:bg-slate-50">
                              <td className="px-5 py-3.5 font-semibold text-navy">{s.name}</td>
                              <td className="px-5 py-3.5 text-slate-600">{s.email}</td>
                              <td className="px-5 py-3.5 text-slate-600">{s.medium}</td>
                              <td className="px-5 py-3.5 text-slate-600">{s.learningMode}</td>
                              <td className="px-5 py-3.5 font-semibold text-royal">{count}</td>
                            </tr>
                          );
                        })}
                        {overview.students.length === 0 && (
                          <tr>
                            <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                              No registered students yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {tab === 'enquiries' && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead className="bg-navy text-white">
                        <tr>
                          <th className="px-4 py-3.5">Student / Parent</th>
                          <th className="px-4 py-3.5">Contact</th>
                          <th className="px-4 py-3.5">Course</th>
                          <th className="px-4 py-3.5">Medium / Mode</th>
                          <th className="px-4 py-3.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {overview.enquiries.map((enq) => (
                          <tr key={enq._id} className="hover:bg-slate-50">
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-navy">{enq.studentName}</div>
                              {enq.parentName && (
                                <div className="text-xs text-slate-500">Parent: {enq.parentName}</div>
                              )}
                            </td>
                            <td className="px-4 py-3.5 text-xs text-slate-600">
                              <div>{enq.mobileNumber}</div>
                              <div>{enq.email}</div>
                            </td>
                            <td className="px-4 py-3.5 text-xs font-medium text-ink">{enq.course}</td>
                            <td className="px-4 py-3.5 text-xs text-slate-600">
                              {enq.medium} · {enq.learningMode}
                            </td>
                            <td className="px-4 py-3.5">
                              <select
                                value={enq.status}
                                onChange={(e) => handleEnquiryStatus(enq._id, e.target.value)}
                                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="enrolled">Enrolled</option>
                                <option value="closed">Closed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                        {overview.enquiries.length === 0 && (
                          <tr>
                            <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                              No student enquiries submitted yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {tab === 'batches' && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <form onSubmit={handleCreateBatch} className="card-surface p-6 space-y-3 lg:col-span-5">
                    <h2 className="font-display text-lg font-bold text-navy">Add Batch Schedule</h2>
                    <input
                      required
                      placeholder="Batch Name (e.g. Morning Class 10 A)"
                      value={batchForm.name}
                      onChange={(e) => setBatchForm((p) => ({ ...p, name: e.target.value }))}
                      className="input-sla"
                    />
                    <input
                      required
                      placeholder="Program (e.g. Class 9–10)"
                      value={batchForm.program}
                      onChange={(e) => setBatchForm((p) => ({ ...p, program: e.target.value }))}
                      className="input-sla"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <select
                        value={batchForm.mode}
                        onChange={(e) => setBatchForm((p) => ({ ...p, mode: e.target.value }))}
                        className="input-sla"
                      >
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                      <input
                        placeholder="Days (e.g. Mon – Sat)"
                        value={batchForm.days}
                        onChange={(e) => setBatchForm((p) => ({ ...p, days: e.target.value }))}
                        className="input-sla"
                      />
                    </div>
                    <input
                      required
                      placeholder="Timing (e.g. 5:00 PM – 6:30 PM)"
                      value={batchForm.timing}
                      onChange={(e) => setBatchForm((p) => ({ ...p, timing: e.target.value }))}
                      className="input-sla"
                    />
                    <button type="submit" className="btn-primary w-full !py-2.5 !text-xs">
                      Create Batch
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {overview.batches.map((b) => (
                      <div key={b._id} className="card-surface p-5 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-display text-base font-bold text-navy">{b.name}</div>
                          <div className="mt-1 text-xs text-slate-600">
                            {b.program} · {b.medium} · {b.days} · {b.timing}
                          </div>
                        </div>
                        <span className="badge-royal !text-[10px]">{b.mode}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
