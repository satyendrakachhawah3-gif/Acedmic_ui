import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { connectStorage, db, getStorageMode } from './store.js';
import { requireAdmin, requireAuth, signToken } from './middleware/auth.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    return false;
  }
  return true;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Senger Learning Academy API',
    storage: getStorageMode(),
    timestamp: new Date().toISOString(),
  });
});

// ======================== AUTH ========================
app.post(
  '/api/auth/register',
  authLimiter,
  [
    body('name').trim().notEmpty().withMessage('Full name is required.'),
    body('email').isEmail().withMessage('Please provide a valid email address.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const existing = await db.findUserByEmail(req.body.email);
      if (existing) {
        return res.status(409).json({ message: 'An account with this email already exists.' });
      }
      const passwordHash = await bcrypt.hash(req.body.password, 10);
      const user = await db.createUser({
        name: req.body.name.trim(),
        email: req.body.email.toLowerCase().trim(),
        passwordHash,
        role: 'student',
        mobileNumber: String(req.body.mobileNumber || '').trim(),
        medium: req.body.medium || 'English Medium',
        learningMode: req.body.learningMode || 'Online',
        studentClass: String(req.body.studentClass || '').trim(),
      });
      const token = signToken(user);
      return res.status(201).json({ token, user });
    } catch (err) {
      return res.status(500).json({ message: 'Registration failed.', detail: err.message });
    }
  }
);

app.post(
  '/api/auth/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('Please enter a valid email address.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const found = await db.findUserByEmail(req.body.email);
      if (!found) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      const match = await bcrypt.compare(req.body.password, found.passwordHash);
      if (!match) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      const user = await db.findUserById(found._id);
      const token = signToken(user);
      return res.json({ token, user });
    } catch (err) {
      return res.status(500).json({ message: 'Login failed.', detail: err.message });
    }
  }
);

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.patch('/api/auth/profile', requireAuth, async (req, res) => {
  try {
    const patch = {
      ...(req.body.name ? { name: String(req.body.name).trim() } : {}),
      ...(req.body.mobileNumber !== undefined ? { mobileNumber: String(req.body.mobileNumber).trim() } : {}),
      ...(req.body.medium ? { medium: req.body.medium } : {}),
      ...(req.body.learningMode ? { learningMode: req.body.learningMode } : {}),
    };
    const user = await db.updateUser(req.user._id, patch);
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Could not update profile.', detail: err.message });
  }
});

// ======================== COURSES ========================
app.get('/api/courses', async (_req, res) => {
  try {
    const courses = await db.listCourses();
    res.json({ courses });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load courses.', detail: err.message });
  }
});

app.post(
  '/api/courses',
  requireAuth,
  requireAdmin,
  [
    body('title').trim().notEmpty().withMessage('Course title is required.'),
    body('category').isIn(['school', 'english', 'technology', 'data-engineering']).withMessage('Invalid category.'),
    body('description').trim().notEmpty().withMessage('Course description is required.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const slug = req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const course = await db.createCourse({
        title: req.body.title.trim(),
        slug,
        category: req.body.category,
        medium: req.body.medium || 'Hindi & English Medium',
        mode: req.body.mode || 'Online & Offline',
        level: req.body.level || 'All Levels',
        description: req.body.description.trim(),
        liveClassUrl: String(req.body.liveClassUrl || '').trim(),
      });
      res.status(201).json({ course });
    } catch (err) {
      res.status(500).json({ message: 'Failed to create course.', detail: err.message });
    }
  }
);

app.delete('/api/courses/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await db.deleteCourse(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete course.', detail: err.message });
  }
});

app.post(
  '/api/courses/:id/lessons',
  requireAuth,
  requireAdmin,
  [body('title').trim().notEmpty().withMessage('Lesson title is required.')],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const updated = await db.addLesson(req.params.id, {
        chapter: String(req.body.chapter || 'Module 1').trim(),
        title: req.body.title.trim(),
        duration: String(req.body.duration || 'Self-paced').trim(),
        videoUrl: String(req.body.videoUrl || '').trim(),
        notesUrl: String(req.body.notesUrl || '').trim(),
      });
      if (!updated) return res.status(404).json({ message: 'Course not found.' });
      res.status(201).json({ course: updated });
    } catch (err) {
      res.status(500).json({ message: 'Failed to attach lesson.', detail: err.message });
    }
  }
);

// ======================== ENROLLMENTS & STUDENT ========================
app.get('/api/enrollments/my', requireAuth, async (req, res) => {
  try {
    const enrollments = await db.listEnrollmentsByStudent(req.user._id);
    res.json({ enrollments });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load enrollments.', detail: err.message });
  }
});

app.post('/api/enrollments', requireAuth, async (req, res) => {
  try {
    if (!req.body.courseId) {
      return res.status(400).json({ message: 'courseId is required.' });
    }
    const enrollment = await db.createEnrollment({
      studentId: req.user._id,
      courseId: req.body.courseId,
      mode: req.body.mode || req.user.learningMode || 'Online',
    });
    res.status(201).json({ enrollment });
  } catch (err) {
    res.status(500).json({ message: 'Could not enroll in course.', detail: err.message });
  }
});

app.patch('/api/enrollments/:id/progress', requireAuth, async (req, res) => {
  try {
    const completedLessons = Array.isArray(req.body.completedLessons) ? req.body.completedLessons : [];
    const progressPercent = Math.max(0, Math.min(100, Number(req.body.progressPercent) || 0));
    const updated = await db.updateEnrollmentProgress(req.params.id, req.user._id, {
      completedLessons,
      progressPercent,
    });
    if (!updated) return res.status(404).json({ message: 'Enrollment not found.' });
    res.json({ enrollment: updated });
  } catch (err) {
    res.status(500).json({ message: 'Could not update progress.', detail: err.message });
  }
});

app.post(
  '/api/student/assignments',
  requireAuth,
  [
    body('courseId').notEmpty().withMessage('Course is required.'),
    body('response').trim().notEmpty().withMessage('Assignment response cannot be empty.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const assignment = await db.createAssignment({
        student: req.user._id,
        course: req.body.courseId,
        title: String(req.body.title || 'Course Assignment').trim(),
        response: req.body.response.trim(),
      });
      res.status(201).json({ assignment });
    } catch (err) {
      res.status(500).json({ message: 'Failed to submit assignment.', detail: err.message });
    }
  }
);

app.get('/api/student/notifications', requireAuth, async (_req, res) => {
  res.json({
    notifications: [
      {
        id: 'welcome-sla',
        title: 'Welcome to Senger Learning Academy',
        message:
          'Enroll in your desired course from the catalog to access chapter-wise lessons, live class links, and PDF notes.',
      },
      {
        id: 'counselling-sla',
        title: 'Academic Counselling & Medium Support',
        message:
          'Need to switch between Hindi Medium and English Medium or Online and Offline modes? Reach out via the Contact page.',
      },
    ],
  });
});

// ======================== ENQUIRIES ========================
app.post(
  '/api/enquiries',
  [
    body('studentName').trim().notEmpty().withMessage('Student name is required.'),
    body('mobileNumber').trim().notEmpty().withMessage('Mobile number is required.'),
    body('course').trim().notEmpty().withMessage('Please select a class or course.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const enquiry = await db.createEnquiry({
        studentName: req.body.studentName.trim(),
        parentName: String(req.body.parentName || '').trim(),
        mobileNumber: req.body.mobileNumber.trim(),
        email: String(req.body.email || '').trim(),
        course: req.body.course.trim(),
        medium: req.body.medium || 'English Medium',
        learningMode: req.body.learningMode || 'Online',
        message: String(req.body.message || '').trim(),
      });
      res.status(201).json({ enquiry, message: 'Enquiry submitted successfully.' });
    } catch (err) {
      res.status(500).json({ message: 'Could not save enquiry.', detail: err.message });
    }
  }
);

app.patch('/api/enquiries/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const allowed = ['new', 'contacted', 'enrolled', 'closed'];
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid enquiry status.' });
    }
    const updated = await db.updateEnquiryStatus(req.params.id, req.body.status);
    if (!updated) return res.status(404).json({ message: 'Enquiry not found.' });
    res.json({ enquiry: updated });
  } catch (err) {
    res.status(500).json({ message: 'Could not update enquiry.', detail: err.message });
  }
});

// ======================== ADMIN ========================
app.get('/api/admin/overview', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const [courses, students, enquiries, batches, enrollments] = await Promise.all([
      db.listCourses(),
      db.listStudents(),
      db.listEnquiries(),
      db.listBatches(),
      db.listAllEnrollments(),
    ]);
    res.json({ courses, students, enquiries, batches, enrollments });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load admin overview.', detail: err.message });
  }
});

app.post(
  '/api/admin/batches',
  requireAuth,
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Batch name is required.'),
    body('program').trim().notEmpty().withMessage('Program is required.'),
    body('timing').trim().notEmpty().withMessage('Timing is required.'),
  ],
  async (req, res) => {
    if (!handleValidation(req, res)) return;
    try {
      const batch = await db.createBatch({
        name: req.body.name.trim(),
        program: req.body.program.trim(),
        medium: req.body.medium || 'Hindi & English Medium',
        mode: req.body.mode || 'Offline',
        days: req.body.days || 'Mon – Sat',
        timing: req.body.timing.trim(),
      });
      res.status(201).json({ batch });
    } catch (err) {
      res.status(500).json({ message: 'Failed to create batch.', detail: err.message });
    }
  }
);

// Public batches read
app.get('/api/batches', async (_req, res) => {
  try {
    const batches = await db.listBatches();
    res.json({ batches });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load batches.', detail: err.message });
  }
});

// Start Server
connectStorage()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[SLA API] Running on http://localhost:${PORT} (storage: ${getStorageMode()})`);
    });
  })
  .catch((err) => {
    console.error('[SLA API] Startup error:', err);
    process.exit(1);
  });
