import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from './models/User.js';
import { Course } from './models/Course.js';
import { Enrollment } from './models/Enrollment.js';
import { Enquiry } from './models/Enquiry.js';
import { Batch } from './models/Batch.js';
import { Assignment } from './models/Assignment.js';
import { DEFAULT_BATCHES, DEFAULT_COURSES } from './data/defaultCourses.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'data', 'store.runtime.json');

let mode = 'json'; // 'mongo' | 'json'

function genId() {
  return crypto.randomBytes(12).toString('hex');
}

function readJsonStore() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    const initial = { users: [], courses: [], enrollments: [], enquiries: [], batches: [], assignments: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeJsonStore(data) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function publicUser(u) {
  if (!u) return null;
  const obj = u.toObject ? u.toObject() : { ...u };
  delete obj.passwordHash;
  return obj;
}

export function getStorageMode() {
  return mode;
}

export async function connectStorage() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
      mode = 'mongo';
      console.log('[SLA DB] Connected to MongoDB via Mongoose.');
      await ensureSeedData();
      return mode;
    } catch (err) {
      console.warn(`[SLA DB] MongoDB unavailable (${err.message}). Using local persisted JSON store for dev/preview.`);
    }
  } else {
    console.warn('[SLA DB] MONGODB_URI not set. Using local persisted JSON store for dev/preview.');
  }
  mode = 'json';
  await ensureSeedData();
  return mode;
}

export async function ensureSeedData() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || 'admin@sengerlearningacademy.in').toLowerCase();
  const adminName = process.env.SEED_ADMIN_NAME || 'Rohit Senger';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe@SLA2026';

  if (mode === 'mongo') {
    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      await Course.insertMany(DEFAULT_COURSES);
      console.log(`[SLA Seed] Seeded ${DEFAULT_COURSES.length} default courses in MongoDB.`);
    }
    const batchCount = await Batch.countDocuments();
    if (batchCount === 0) {
      await Batch.insertMany(DEFAULT_BATCHES);
    }
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: 'admin',
        medium: 'Bilingual',
        learningMode: 'Hybrid',
      });
      console.log(`[SLA Seed] Created default admin account: ${adminEmail}`);
    }
    return;
  }

  const db = readJsonStore();
  let changed = false;

  if (db.courses.length === 0) {
    db.courses = DEFAULT_COURSES.map((c) => ({
      _id: genId(),
      ...c,
      lessons: (c.lessons || []).map((l) => ({ _id: genId(), ...l })),
      createdAt: new Date().toISOString(),
    }));
    changed = true;
  }
  if (db.batches.length === 0) {
    db.batches = DEFAULT_BATCHES.map((b) => ({ _id: genId(), ...b, createdAt: new Date().toISOString() }));
    changed = true;
  }
  if (!db.users.some((u) => u.email.toLowerCase() === adminEmail)) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    db.users.push({
      _id: genId(),
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'admin',
      mobileNumber: '',
      medium: 'Bilingual',
      learningMode: 'Hybrid',
      createdAt: new Date().toISOString(),
    });
    changed = true;
    console.log(`[SLA Seed] Created default admin account: ${adminEmail}`);
  }

  if (changed) writeJsonStore(db);
}

export const db = {
  // Users
  async findUserByEmail(email) {
    const normalized = String(email).toLowerCase().trim();
    if (mode === 'mongo') return User.findOne({ email: normalized });
    return readJsonStore().users.find((u) => u.email === normalized) || null;
  },
  async findUserById(id) {
    if (mode === 'mongo') return publicUser(await User.findById(id));
    const user = readJsonStore().users.find((u) => String(u._id) === String(id));
    return publicUser(user);
  },
  async createUser(payload) {
    if (mode === 'mongo') return publicUser(await User.create(payload));
    const store = readJsonStore();
    const user = { _id: genId(), ...payload, email: payload.email.toLowerCase().trim(), createdAt: new Date().toISOString() };
    store.users.push(user);
    writeJsonStore(store);
    return publicUser(user);
  },
  async updateUser(id, patch) {
    if (mode === 'mongo') return publicUser(await User.findByIdAndUpdate(id, patch, { new: true }));
    const store = readJsonStore();
    const idx = store.users.findIndex((u) => String(u._id) === String(id));
    if (idx === -1) return null;
    store.users[idx] = { ...store.users[idx], ...patch, updatedAt: new Date().toISOString() };
    writeJsonStore(store);
    return publicUser(store.users[idx]);
  },
  async listStudents() {
    if (mode === 'mongo') return (await User.find({ role: 'student' }).sort({ createdAt: -1 })).map(publicUser);
    return readJsonStore().users.filter((u) => u.role === 'student').map(publicUser).reverse();
  },

  // Courses
  async listCourses() {
    if (mode === 'mongo') return Course.find().sort({ createdAt: 1 });
    return readJsonStore().courses;
  },
  async createCourse(payload) {
    if (mode === 'mongo') return Course.create(payload);
    const store = readJsonStore();
    const course = {
      _id: genId(),
      lessons: [],
      ...payload,
      createdAt: new Date().toISOString(),
    };
    store.courses.push(course);
    writeJsonStore(store);
    return course;
  },
  async deleteCourse(id) {
    if (mode === 'mongo') return Course.findByIdAndDelete(id);
    const store = readJsonStore();
    const before = store.courses.length;
    store.courses = store.courses.filter((c) => String(c._id) !== String(id));
    store.enrollments = store.enrollments.filter((e) => String(e.course) !== String(id));
    writeJsonStore(store);
    return before !== store.courses.length;
  },
  async addLesson(courseId, lesson) {
    if (mode === 'mongo') {
      const course = await Course.findById(courseId);
      if (!course) return null;
      course.lessons.push(lesson);
      await course.save();
      return course;
    }
    const store = readJsonStore();
    const course = store.courses.find((c) => String(c._id) === String(courseId));
    if (!course) return null;
    course.lessons = course.lessons || [];
    course.lessons.push({ _id: genId(), ...lesson });
    writeJsonStore(store);
    return course;
  },

  // Enrollments
  async listEnrollmentsByStudent(studentId) {
    if (mode === 'mongo') {
      return Enrollment.find({ student: studentId }).populate('course').sort({ createdAt: -1 });
    }
    const store = readJsonStore();
    return store.enrollments
      .filter((e) => String(e.student) === String(studentId))
      .map((e) => ({
        ...e,
        course: store.courses.find((c) => String(c._id) === String(e.course)) || null,
      }))
      .filter((e) => e.course);
  },
  async listAllEnrollments() {
    if (mode === 'mongo') return Enrollment.find().populate('course').populate('student', 'name email');
    const store = readJsonStore();
    return store.enrollments;
  },
  async createEnrollment({ studentId, courseId, mode: learnMode }) {
    if (mode === 'mongo') {
      const existing = await Enrollment.findOne({ student: studentId, course: courseId });
      if (existing) return existing;
      return Enrollment.create({ student: studentId, course: courseId, mode: learnMode || 'Online' });
    }
    const store = readJsonStore();
    const existing = store.enrollments.find(
      (e) => String(e.student) === String(studentId) && String(e.course) === String(courseId)
    );
    if (existing) return existing;
    const item = {
      _id: genId(),
      student: studentId,
      course: courseId,
      mode: learnMode || 'Online',
      completedLessons: [],
      progressPercent: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    store.enrollments.push(item);
    writeJsonStore(store);
    return item;
  },
  async updateEnrollmentProgress(id, studentId, { completedLessons, progressPercent }) {
    if (mode === 'mongo') {
      return Enrollment.findOneAndUpdate(
        { _id: id, student: studentId },
        {
          completedLessons,
          progressPercent,
          status: progressPercent >= 100 ? 'completed' : 'active',
        },
        { new: true }
      );
    }
    const store = readJsonStore();
    const idx = store.enrollments.findIndex(
      (e) => String(e._id) === String(id) && String(e.student) === String(studentId)
    );
    if (idx === -1) return null;
    store.enrollments[idx] = {
      ...store.enrollments[idx],
      completedLessons,
      progressPercent,
      status: progressPercent >= 100 ? 'completed' : 'active',
    };
    writeJsonStore(store);
    return store.enrollments[idx];
  },

  // Enquiries
  async createEnquiry(payload) {
    if (mode === 'mongo') return Enquiry.create(payload);
    const store = readJsonStore();
    const enq = { _id: genId(), status: 'new', ...payload, createdAt: new Date().toISOString() };
    store.enquiries.unshift(enq);
    writeJsonStore(store);
    return enq;
  },
  async listEnquiries() {
    if (mode === 'mongo') return Enquiry.find().sort({ createdAt: -1 });
    return readJsonStore().enquiries;
  },
  async updateEnquiryStatus(id, status) {
    if (mode === 'mongo') return Enquiry.findByIdAndUpdate(id, { status }, { new: true });
    const store = readJsonStore();
    const idx = store.enquiries.findIndex((e) => String(e._id) === String(id));
    if (idx === -1) return null;
    store.enquiries[idx].status = status;
    writeJsonStore(store);
    return store.enquiries[idx];
  },

  // Batches
  async listBatches() {
    if (mode === 'mongo') return Batch.find().sort({ createdAt: -1 });
    return readJsonStore().batches;
  },
  async createBatch(payload) {
    if (mode === 'mongo') return Batch.create(payload);
    const store = readJsonStore();
    const batch = { _id: genId(), ...payload, createdAt: new Date().toISOString() };
    store.batches.unshift(batch);
    writeJsonStore(store);
    return batch;
  },

  // Assignments
  async createAssignment(payload) {
    if (mode === 'mongo') return Assignment.create(payload);
    const store = readJsonStore();
    const item = { _id: genId(), status: 'submitted', ...payload, createdAt: new Date().toISOString() };
    store.assignments.unshift(item);
    writeJsonStore(store);
    return item;
  },
};
