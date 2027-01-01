export const DEFAULT_COURSES = [
  {
    slug: 'class-1-5',
    title: 'Class 1 to Class 5 — Primary Foundation',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Primary',
    description:
      'Build curiosity, reading fluency, numerical confidence, and disciplined study habits through concept-first teaching.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Orientation', title: 'Study Habits & Daily Practice Walkthrough', duration: '20 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Mathematics', title: 'Number Sense & Mental Arithmetic Basics', duration: '35 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Languages', title: 'Reading Comprehension & Sentence Formation', duration: '30 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'class-6-8',
    title: 'Class 6 to Class 8 — Middle School',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Middle',
    description:
      'Structured subject-wise teaching in Mathematics, Science, Social Science, English, Hindi, and Computer Basics.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Science', title: 'Foundations of Matter, Energy & Motion', duration: '40 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Mathematics', title: 'Algebraic Thinking & Geometry Essentials', duration: '45 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'class-9-10',
    title: 'Class 9 and Class 10 — Board Preparation',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Secondary',
    description:
      'Complete syllabus coverage aligned for board exam performance, answer writing, weekly tests, and mock exams.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Mathematics', title: 'Linear Equations & Quadratic Concepts', duration: '50 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Science', title: 'Core Physics Laws & Numericals Approach', duration: '48 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Exam Strategy', title: 'Board Answer Presentation & Time Management', duration: '30 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'class-11-12',
    title: 'Class 11 and Class 12 — Science / Commerce / Arts',
    category: 'school',
    medium: 'Hindi & English Medium',
    mode: 'Online & Offline',
    level: 'Senior Secondary',
    description:
      'Stream-focused guidance across Science, Commerce, and Arts with concept clarity, notes, and mock test series.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Orientation', title: 'Stream Roadmap & Board Study Planner', duration: '25 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Core Track', title: 'Structured Problem Solving & Revision Method', duration: '45 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'english-communication-spoken',
    title: 'Spoken English & Fluency Program',
    category: 'english',
    medium: 'Bilingual Guided',
    mode: 'Online & Offline',
    level: 'Beginner – Advanced',
    description:
      'Basic English, Spoken English, Grammar, Vocabulary Building, and live real-life speaking practice sessions.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Level 1 · Beginner', title: 'Everyday Sentence Building & Core Tenses', duration: '35 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Level 2 · Intermediate', title: 'Fluency Drills & Active Conversation Practice', duration: '40 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Level 3 · Advanced', title: 'Natural Expression & Pronunciation Clarity', duration: '35 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'english-public-speaking-interviews',
    title: 'Public Speaking, Personality & Interview Prep',
    category: 'english',
    medium: 'English + Guidance',
    mode: 'Online & Offline',
    level: 'Intermediate – Advanced',
    description:
      'Public speaking, body language, group discussion skills, professional communication, and mock interview practice.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Stage Confidence', title: 'Structuring Speeches & Storytelling Basics', duration: '38 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Career Readiness', title: 'HR Interviews & Group Discussion Etiquette', duration: '42 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'programming-fundamentals',
    title: 'Programming Fundamentals (C, C++, Java, Python)',
    category: 'technology',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Beginner – Intermediate',
    description:
      'Master coding logic, pointers, memory, OOP principles, collections, and clean problem-solving across C, C++, Java, and Python.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Foundations', title: 'Variables, Loops, Functions & Dry Running', duration: '45 min', videoUrl: '', notesUrl: '' },
      { chapter: 'OOP Principles', title: 'Classes, Objects, Inheritance & Polymorphism', duration: '50 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'fullstack-mern',
    title: 'Full-Stack MERN Web Development',
    category: 'technology',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Beginner – Job Ready',
    description:
      'HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, authentication, and full-stack capstone projects.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Frontend', title: 'Modern HTML5, CSS3 & JavaScript ES6+', duration: '55 min', videoUrl: '', notesUrl: '' },
      { chapter: 'React.js', title: 'Components, Hooks, State & Client Routing', duration: '60 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Backend & DB', title: 'Node.js, Express REST APIs & MongoDB Schemas', duration: '60 min', videoUrl: '', notesUrl: '' },
    ],
  },
  {
    slug: 'data-engineering-track',
    title: 'Data Engineering Complete Track',
    category: 'data-engineering',
    medium: 'English + Hindi Explanation',
    mode: 'Online & Offline',
    level: 'Career Track',
    description:
      'Python, SQL, Advanced SQL, Data Warehousing, ETL/ELT Pipelines, Apache Hadoop, Apache Spark, Cloud, AWS/Azure & Projects.',
    liveClassUrl: '',
    lessons: [
      { chapter: 'Python & SQL', title: 'Python for Data & Relational SQL Modeling', duration: '55 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Advanced SQL', title: 'Window Functions, CTEs & Query Optimization', duration: '50 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Warehousing & ETL', title: 'Star Schema & Designing Reliable ETL Pipelines', duration: '60 min', videoUrl: '', notesUrl: '' },
      { chapter: 'Big Data & Cloud', title: 'Hadoop, PySpark & AWS/Azure Fundamentals', duration: '65 min', videoUrl: '', notesUrl: '' },
    ],
  },
];

export const DEFAULT_BATCHES = [
  {
    name: 'Primary Foundation Batch',
    program: 'Class 1 to Class 5',
    medium: 'Hindi & English Medium',
    mode: 'Offline',
    days: 'Mon – Sat',
    timing: 'Morning / Afternoon Slot',
  },
  {
    name: 'Board Prep Batch',
    program: 'Class 9 and Class 10',
    medium: 'Hindi & English Medium',
    mode: 'Hybrid',
    days: 'Mon – Sat',
    timing: 'Evening Slot',
  },
  {
    name: 'Spoken English Practice Circle',
    program: 'English Communication',
    medium: 'Bilingual Guided',
    mode: 'Online',
    days: 'Mon – Fri (Sat Speaking Lab)',
    timing: 'Weekday Evening Slot',
  },
  {
    name: 'Data Engineering Cohort',
    program: 'Data Engineering Track',
    medium: 'English + Hindi Explanation',
    mode: 'Hybrid',
    days: 'Weekday & Weekend Tracks',
    timing: 'Lab-Guided Sessions',
  },
];
