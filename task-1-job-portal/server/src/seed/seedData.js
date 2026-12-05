const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

const SAMPLE_JOBS = [
  {
    title: 'Product Designer',
    company: 'Atelier North',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: '$125k – $155k',
    description:
      'Join our small, thoughtful design studio building calm productivity tools for independent teams. You will own end-to-end product flows from early sketches to polished Figma specs and partner closely with engineers.',
    requirements: [
      '3+ years designing web applications',
      'Strong typography, layout, and systems thinking',
      'Experience conducting lightweight user interviews',
    ],
  },
  {
    title: 'Frontend Engineer (React)',
    company: 'Fieldwork Labs',
    location: 'Remote',
    type: 'remote',
    salary: '$115k – $145k',
    description:
      'We are looking for a craft-focused frontend engineer to shape our customer-facing workspace. You care deeply about accessibility, responsive layouts, and snappy interactions.',
    requirements: [
      'Proficiency in React, modern JavaScript/TypeScript, and CSS',
      'Experience with REST APIs and state management',
      'Eye for clean UI details and WCAG AA accessibility',
    ],
  },
  {
    title: 'Backend Node.js Developer',
    company: 'Harbor & Co.',
    location: 'New York, NY',
    type: 'full-time',
    salary: '$130k – $160k',
    description:
      'Build reliable APIs, background workers, and data pipelines that power our logistics platform. You will collaborate with product managers to design clean schemas and fast endpoints.',
    requirements: [
      '3+ years with Node.js, Express, and MongoDB or PostgreSQL',
      'Solid understanding of authentication, indexing, and error handling',
      'Comfort writing automated integration tests',
    ],
  },
  {
    title: 'UX Research Intern',
    company: 'Kindred Studio',
    location: 'London, UK',
    type: 'internship',
    salary: '£2,200 / month',
    description:
      'A 12-week paid internship where you will shadow senior researchers, synthesize usability sessions, and help shape how we test early prototypes with real customers.',
    requirements: [
      'Currently enrolled in or recently graduated from HCI, Design, or Psychology',
      'Curiosity about human behavior and clear written communication',
      'Portfolio or class project demonstrating research methods',
    ],
  },
  {
    title: 'Full-Stack Software Engineer',
    company: 'Meadow Health',
    location: 'Austin, TX',
    type: 'full-time',
    salary: '$120k – $150k',
    description:
      'Help patients and clinicians stay connected between visits. You will build scheduling, messaging, and care-plan features across our React frontend and Node/MongoDB backend.',
    requirements: [
      'Experience shipping full-stack web features in production',
      'Familiarity with React, Node.js, and MongoDB',
      'Empathy for non-technical users',
    ],
  },
  {
    title: 'Technical Writer',
    company: 'Loomworks',
    location: 'Remote',
    type: 'part-time',
    salary: '$55 – $70 / hr',
    description:
      'Create clear, welcoming developer documentation, quickstart guides, and API reference examples. Ideal for someone who enjoys turning complex concepts into approachable prose.',
    requirements: [
      'Proven portfolio of developer docs or technical tutorials',
      'Ability to read JavaScript/REST API code',
      '20 hours/week flexible schedule',
    ],
  },
  {
    title: 'Junior QA & Accessibility Tester',
    company: 'Civic Digital',
    location: 'Toronto, Canada',
    type: 'full-time',
    salary: 'CAD $72k – $88k',
    description:
      'Ensure our public-sector web portals work smoothly for everyone, including keyboard-only and screen-reader users. You will write test plans and partner with engineers to fix issues.',
    requirements: [
      'Familiarity with WCAG 2.1 AA guidelines and screen readers',
      'Experience filing clear, reproducible bug reports',
      'Basic knowledge of HTML/CSS and browser DevTools',
    ],
  },
  {
    title: 'Data Analyst',
    company: 'Solstice Energy',
    location: 'Berlin, Germany',
    type: 'full-time',
    salary: '€62k – €78k',
    description:
      'Turn smart-grid telemetry into clear insights for our operations and policy teams. You will build dashboards, run cohort analyses, and maintain clean SQL/Python models.',
    requirements: [
      'Strong SQL skills and experience with Python or R',
      'Ability to explain findings to non-technical stakeholders',
      'Interest in clean energy and sustainability',
    ],
  },
  {
    title: 'Software Engineering Intern',
    company: 'Paperplane',
    location: 'San Francisco, CA',
    type: 'internship',
    salary: '$42 / hr',
    description:
      'Spend the summer shipping real features alongside a mentor on our core collaboration team. Great opportunity to learn modern React, Node.js, and production deployment.',
    requirements: [
      'Pursuing a degree in Computer Science or equivalent coding experience',
      'Familiarity with JavaScript, Git, and web fundamentals',
      'Collaborative attitude and eagerness to learn',
    ],
  },
  {
    title: 'Customer Success Specialist',
    company: 'Bramble Notes',
    location: 'Remote',
    type: 'remote',
    salary: '$65k – $80k',
    description:
      'Be the friendly human voice for teams onboarding onto Bramble Notes. You will host kickoff calls, answer thoughtful questions, and share customer feedback with product.',
    requirements: [
      '2+ years in customer success, support, or account management',
      'Warm, concise written and verbal communication',
      'Comfort troubleshooting web apps',
    ],
  },
  {
    title: 'DevOps & Cloud Engineer',
    company: 'Kestrel Systems',
    location: 'New York, NY',
    type: 'full-time',
    salary: '$145k – $175k',
    description:
      'Own our CI/CD pipelines, container infrastructure, and observability stack. Help our engineering teams ship safely multiple times a day without friction.',
    requirements: [
      'Experience with Docker, Terraform, and AWS or GCP',
      'Strong Linux networking and security fundamentals',
      'Experience setting up monitoring and alerting',
    ],
  },
  {
    title: 'Part-Time Brand & Motion Designer',
    company: 'Oakhaven Coffee',
    location: 'Austin, TX',
    type: 'part-time',
    salary: '$50 – $65 / hr',
    description:
      'Craft warm, tactile visual assets for our seasonal launches, packaging, and web storefront. Around 15–20 hours per week with flexible studio or remote collaboration.',
    requirements: [
      'Portfolio showcasing editorial typography and subtle motion',
      'Proficiency in Figma, Illustrator, and After Effects',
      'Passion for craft food & beverage brands',
    ],
  },
  {
    title: 'Mobile Engineer (React Native)',
    company: 'Trailhead',
    location: 'Remote',
    type: 'remote',
    salary: '$125k – $150k',
    description:
      'Build offline-friendly hiking and local trail maps for iOS and Android. You will work on smooth map interactions, battery-conscious GPS tracking, and clean UI.',
    requirements: [
      '2+ years building production React Native apps',
      'Experience with offline storage and native bridges',
      'Love for the outdoors is a bonus',
    ],
  },
  {
    title: 'People Operations Coordinator',
    company: 'Vespera',
    location: 'London, UK',
    type: 'part-time',
    salary: '£32k – £38k (pro-rata)',
    description:
      'Support hiring coordination, onboarding rituals, and team offsites for our 45-person distributed studio. Three days a week, hybrid in central London.',
    requirements: [
      'Organized, empathetic, and detail-oriented',
      'Prior experience in recruiting coordination or HR ops',
      'Great at making new hires feel welcome',
    ],
  },
  {
    title: 'Design Systems Engineer',
    company: 'Canvas & Clay',
    location: 'Berlin, Germany',
    type: 'remote',
    salary: '€75k – €95k',
    description:
      'Bridge design and engineering by maintaining our accessible component library, tokens, and documentation. Help product teams move fast while keeping the UI calm and consistent.',
    requirements: [
      'Deep expertise in CSS, React, and ARIA patterns',
      'Experience maintaining a shared UI kit or design system',
      'Strong collaboration with designers',
    ],
  },
];

async function seedDatabase({ reset = false } = {}) {
  if (reset) {
    await Promise.all([
      Application.deleteMany({}),
      Job.deleteMany({}),
      User.deleteMany({}),
    ]);
  }

  let admin = await User.findOne({ email: 'admin@kindred.jobs' });
  if (!admin) {
    admin = await User.create({
      name: 'Maya Lin (Admin)',
      email: 'admin@kindred.jobs',
      password: 'Password123!',
      role: 'admin',
    });
  }

  let demoUser = await User.findOne({ email: 'alex@kindred.jobs' });
  if (!demoUser) {
    demoUser = await User.create({
      name: 'Alex Rivera',
      email: 'alex@kindred.jobs',
      password: 'Password123!',
      role: 'user',
    });
  }

  const existingJobsCount = await Job.countDocuments();
  if (existingJobsCount === 0) {
    const jobsWithOwner = SAMPLE_JOBS.map((job) => ({
      ...job,
      createdBy: admin._id,
    }));
    await Job.insertMany(jobsWithOwner);
  }

  return {
    adminEmail: admin.email,
    userEmail: demoUser.email,
    jobsCount: await Job.countDocuments(),
  };
}

module.exports = { seedDatabase, SAMPLE_JOBS };
