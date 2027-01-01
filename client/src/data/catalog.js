export const SCHOOL_BANDS = [
  {
    id: 'class-1-5',
    slug: 'class-1-5',
    title: 'Class 1 to Class 5',
    subtitle: 'Primary Foundation Program',
    category: 'school',
    mediums: ['Hindi Medium', 'English Medium'],
    modes: ['Online', 'Offline'],
    subjects: ['Mathematics', 'Hindi / English', 'EVS (Environmental Studies)', 'General Knowledge', 'Foundational Reading & Writing'],
    description:
      'Build strong curiosity, reading fluency, numerical confidence, and disciplined study habits through concept-first teaching.',
    highlights: [
      'Activity-based concept clarity',
      'Bilingual support for Hindi & English Medium',
      'Regular parent progress updates',
      'Guided homework and practice sheets',
    ],
  },
  {
    id: 'class-6-8',
    slug: 'class-6-8',
    title: 'Class 6 to Class 8',
    subtitle: 'Middle School Concept Builder',
    category: 'school',
    mediums: ['Hindi Medium', 'English Medium'],
    modes: ['Online', 'Offline'],
    subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Computer Basics'],
    description:
      'Transition smoothly into structured subjects with deep fundamentals in science, mathematics, languages, and analytical thinking.',
    highlights: [
      'Chapter-wise recorded video lectures',
      'Structured notes and PDF worksheets',
      'Weekly concept quizzes & revisions',
      'Doubt-solving sessions online & offline',
    ],
  },
  {
    id: 'class-9-10',
    slug: 'class-9-10',
    title: 'Class 9 and Class 10',
    subtitle: 'Board Foundation & Exam Readiness',
    category: 'school',
    mediums: ['Hindi Medium', 'English Medium'],
    modes: ['Online', 'Offline'],
    subjects: ['Mathematics', 'Science (Physics, Chemistry, Biology)', 'Social Science', 'English', 'Hindi', 'IT / Computer Applications'],
    description:
      'Thorough syllabus coverage aligned for strong board exam performance, answer-writing mastery, and problem-solving speed.',
    highlights: [
      'Complete chapter-wise lectures & revision',
      'Previous-year question paper analysis',
      'Mock examinations with evaluation',
      'Individual weak-area tracking',
    ],
  },
  {
    id: 'class-11-12',
    slug: 'class-11-12',
    title: 'Class 11 and Class 12',
    subtitle: 'Senior Secondary Streams',
    category: 'school',
    mediums: ['Hindi Medium', 'English Medium'],
    modes: ['Online', 'Offline'],
    streams: [
      {
        name: 'Science',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science'],
      },
      {
        name: 'Commerce',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / IP', 'English'],
      },
      {
        name: 'Arts',
        subjects: ['History', 'Political Science', 'Geography', 'Economics', 'Sociology', 'English / Hindi'],
      },
    ],
    subjects: ['Science Stream', 'Commerce Stream', 'Arts Stream'],
    description:
      'Specialized senior secondary guidance across Science, Commerce, and Arts with exam-focused preparation and career clarity.',
    highlights: [
      'Dedicated subject-wise modules',
      'Full syllabus + revision test series',
      'Board answer presentation coaching',
      'Academic & higher-education mentoring',
    ],
  },
];

export const SCHOOL_FEATURES = [
  'Subject-wise structured learning',
  'Chapter-wise recorded video lectures',
  'Live interactive online classes',
  'Focused offline classroom teaching',
  'Clean notes & downloadable PDF materials',
  'Daily practice questions & worksheets',
  'Weekly revision tests',
  'Full-syllabus mock examinations',
  'Continuous student progress tracking',
];

export const ENGLISH_COURSES = [
  {
    id: 'basic-english',
    title: 'Basic English',
    level: 'Beginner',
    summary: 'Sentence structure, everyday phrases, pronunciation fundamentals, and building comfort reading and speaking English.',
  },
  {
    id: 'spoken-english',
    title: 'Spoken English',
    level: 'Beginner – Advanced',
    summary: 'Fluency drills, daily conversation practice, active listening, and natural expression for real-life situations.',
  },
  {
    id: 'english-grammar',
    title: 'English Grammar',
    level: 'Beginner – Intermediate',
    summary: 'Clear mastery of tenses, voice, narration, prepositions, clauses, and error-free written and spoken communication.',
  },
  {
    id: 'vocabulary-building',
    title: 'Vocabulary Building',
    level: 'All Levels',
    summary: 'High-utility word banks, idioms, collocations, context-based usage, and practical retention techniques.',
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    level: 'Intermediate – Advanced',
    summary: 'Stage confidence, voice modulation, speech structuring, storytelling, and overcoming hesitation in front of groups.',
  },
  {
    id: 'personality-development',
    title: 'Personality Development',
    level: 'All Levels',
    summary: 'Body language, etiquette, self-presentation, emotional clarity, goal-setting, and confident interpersonal habits.',
  },
  {
    id: 'interview-preparation',
    title: 'Interview Preparation',
    level: 'Intermediate – Advanced',
    summary: 'Self-introduction crafting, HR & behavioral questions, mock interviews, resume walkthroughs, and constructive feedback.',
  },
  {
    id: 'professional-communication',
    title: 'Professional Communication',
    level: 'Advanced',
    summary: 'Workplace emails, meeting etiquette, client presentations, structured reporting, and concise executive expression.',
  },
  {
    id: 'group-discussion',
    title: 'Group Discussion Skills',
    level: 'Intermediate – Advanced',
    summary: 'Initiating discussions, respectful rebuttal, structured arguments, active listening, and summarizing key viewpoints.',
  },
];

export const ENGLISH_LEVELS = [
  {
    name: 'Beginner',
    focus: 'Core Foundations',
    details: 'Build comfort with basic grammar, everyday vocabulary, listening comprehension, and simple spoken sentences.',
  },
  {
    name: 'Intermediate',
    focus: 'Fluency & Accuracy',
    details: 'Speak with smoother transitions, handle real-world conversations, improve presentation clarity, and eliminate common errors.',
  },
  {
    name: 'Advanced',
    focus: 'Executive & Public Mastery',
    details: 'Refine persuasive speaking, group discussions, professional writing, storytelling, and high-stakes interview readiness.',
  },
];

export const DATA_ENGINEERING_MODULES = [
  {
    title: 'Python Programming',
    topics: ['Core Python, OOP, & file handling', 'Pandas, NumPy & data manipulation', 'Scripting for automation & APIs'],
  },
  {
    title: 'SQL and Databases',
    topics: ['Relational database modeling & normalization', 'Joins, aggregations & indexing', 'PostgreSQL / MySQL practical labs'],
  },
  {
    title: 'Advanced SQL',
    topics: ['Window functions & CTEs', 'Query execution plans & optimization', 'Stored procedures & analytical queries'],
  },
  {
    title: 'Data Warehousing',
    topics: ['OLTP vs OLAP architectures', 'Star & snowflake schemas', 'Slowly Changing Dimensions (SCD)'],
  },
  {
    title: 'ETL and ELT Pipelines',
    topics: ['Data ingestion, cleansing & validation', 'Orchestration workflows & scheduling', 'Idempotency, logging & monitoring'],
  },
  {
    title: 'Apache Hadoop',
    topics: ['Distributed storage concepts (HDFS)', 'Cluster architecture & MapReduce basics', 'Ecosystem overview (Hive, YARN)'],
  },
  {
    title: 'Apache Spark',
    topics: ['Spark Core, DataFrames & Spark SQL', 'PySpark transformations & actions', 'Partitioning, caching & performance tuning'],
  },
  {
    title: 'Data Processing',
    topics: ['Batch vs streaming paradigms', 'Parquet, Avro & columnar storage', 'Data quality frameworks & schemas'],
  },
  {
    title: 'Cloud Computing',
    topics: ['Cloud architecture fundamentals', 'Compute, storage, networking & IAM', 'Cost awareness & security hygiene'],
  },
  {
    title: 'AWS / Azure Fundamentals',
    topics: ['Object storage (S3 / ADLS), IAM & VPC basics', 'Managed data services overview', 'Deploying cloud data workflows'],
  },
  {
    title: 'Real-world Data Engineering Projects',
    topics: ['End-to-end ingestion-to-warehouse pipeline', 'PySpark transformation & analytics layer', 'Portfolio documentation & interview prep'],
  },
];

export const PROGRAMMING_COURSES = [
  {
    name: 'C Programming',
    focus: 'Low-level logic, pointers, memory, arrays, structures & problem solving.',
    badge: 'Core CS',
  },
  {
    name: 'C++',
    focus: 'Object-oriented programming, STL containers, algorithms & competitive logic.',
    badge: 'OOP & DSA Ready',
  },
  {
    name: 'Java',
    focus: 'Core Java, OOP principles, collections, exception handling & backend fundamentals.',
    badge: 'Enterprise',
  },
  {
    name: 'Python',
    focus: 'Clean syntax, scripting, automation, data structures & analytics readiness.',
    badge: 'Versatile',
  },
];

export const WEB_DEV_TRACK = {
  title: 'Full-Stack MERN Web Development',
  modules: [
    'HTML5 Semantic Structure & Accessibility',
    'CSS3, Flexbox, Grid & Responsive Design',
    'Modern JavaScript (ES6+, Async/Await, DOM)',
    'React.js, Hooks, Routing & State Management',
    'Node.js & REST API Architecture',
    'Express.js Middleware, Validation & Auth',
    'MongoDB & Mongoose Schema Design',
    'Full-Stack MERN Deployment & Capstone Projects',
  ],
};

export const OFFLINE_BATCHES = [
  {
    id: 'batch-primary',
    program: 'School Classes 1–5',
    medium: 'Hindi & English Medium',
    days: 'Mon – Sat',
    timing: 'Morning & Afternoon Batches (Confirmed at Admission)',
  },
  {
    id: 'batch-middle',
    program: 'School Classes 6–8',
    medium: 'Hindi & English Medium',
    days: 'Mon – Sat',
    timing: 'Afternoon & Evening Batches',
  },
  {
    id: 'batch-board',
    program: 'School Classes 9–12 (Sci / Com / Arts)',
    medium: 'Hindi & English Medium',
    days: 'Mon – Sat',
    timing: 'Morning & Evening Batches',
  },
  {
    id: 'batch-english',
    program: 'English Communication & Spoken English',
    medium: 'Bilingual Guided',
    days: 'Mon – Fri (Speaking Lab Sat)',
    timing: 'Flexible Weekday Slots',
  },
  {
    id: 'batch-tech',
    program: 'Data Engineering, Programming & MERN',
    medium: 'English + Hindi Explanation',
    days: 'Weekday & Weekend Tracks',
    timing: 'Practical Lab Sessions',
  },
];

export const DEFAULT_COURSE_OPTIONS = [
  'Class 1 to Class 5',
  'Class 6 to Class 8',
  'Class 9 and Class 10',
  'Class 11 and Class 12 — Science',
  'Class 11 and Class 12 — Commerce',
  'Class 11 and Class 12 — Arts',
  'Basic / Spoken English',
  'English Grammar & Vocabulary',
  'Public Speaking & Personality Development',
  'Interview Prep & Professional Communication',
  'Data Engineering Track',
  'Programming Fundamentals (C / C++ / Java / Python)',
  'Full-Stack MERN Web Development',
];
