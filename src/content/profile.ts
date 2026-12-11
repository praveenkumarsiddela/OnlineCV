// Personal details. Sources: LinkedIn profile export, the previous portfolio
// site and the resume PDF in public/files. Edit here, not in components.

export const profile = {
  name: 'Praveen Kumar Siddela',
  shortName: 'Praveen Siddela',
  firstName: 'Praveen',
  lastName: 'Siddela',
  initials: 'PS',
  role: 'Senior Data Engineer',
  company: 'The Walt Disney Company',
  location: 'United States',
  experienceLabel: '6+ years',
  email: 'praveenkumarsiddelaasu@gmail.com',
  phone: '+1 480 919 5206',
  phoneHref: 'tel:+14809195206',
  linkedin: 'https://www.linkedin.com/in/psiddela05',
  github: 'https://github.com/praveenkumarsiddela',
  resume: `${import.meta.env.BASE_URL}files/Praveen_Resume.pdf`,
  formspree: 'https://formspree.io/f/mldrdebz',
  // Hero rotating lines: industries and practices named in the LinkedIn summary.
  heroLines: [
    'Lakehouse platforms',
    'Medallion architecture',
    'Healthcare data you can trust',
    'Pipelines that are safe to re-run',
  ],
  tagline:
    'I design and build cloud data platforms that turn complex, messy sources into trusted, business-ready data.',
  // From the LinkedIn summary, shortened.
  summary:
    'Senior Data Engineer with 6+ years of experience designing and building scalable cloud data platforms and ETL/ELT pipelines across entertainment, healthcare, insurance and AI-driven industries.',
  industries: ['Entertainment', 'Healthcare', 'Insurance', 'AI-driven'],
  // The working method, in Praveen's own words from the knowledge base.
  method: [
    {
      k: '01',
      title: 'Understand the source',
      text: 'I start by understanding where the data comes from: its format, its size and its quirks.',
    },
    {
      k: '02',
      title: 'Make every load safe to re-run',
      text: 'Each file loads exactly once, even if a job runs twice, and a failed load waits safely for the next run.',
    },
    {
      k: '03',
      title: 'Check real data',
      text: 'I reconcile counts and check real data before I trust a result.',
    },
    {
      k: '04',
      title: 'Find the real cause',
      text: 'I trace a problem to its real cause before I tune anything.',
    },
  ],
} as const;
