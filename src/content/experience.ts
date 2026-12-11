// Career chapters, newest first. Titles and dates come from LinkedIn.
// Each chapter is a short story plus the metrics worth highlighting.
// Staging figures are labelled "staging" on purpose: do not drop that word.

export type WorldKind = 'insight' | 'enterprise' | 'campus' | 'ai' | 'health' | 'cinema';

export interface Stat {
  value: string;
  label: string;
  note?: string;
}

export interface Role {
  title: string;
  period: string;
  location: string;
  note?: string;
}

export interface Mission {
  code: string;
  title: string;
  text: string;
}

export interface Chapter {
  id: string;
  index: string;
  company: string;
  shortName: string;
  industry: string;
  world: WorldKind;
  years: string;
  roles: Role[];
  headline: string;
  story: string;
  stats?: Stat[];
  missions?: Mission[];
  tech: string[];
}

export const chapters: Chapter[] = [
  {
    id: 'disney',
    index: '01',
    company: 'The Walt Disney Company',
    shortName: 'Disney',
    industry: 'Entertainment',
    world: 'cinema',
    years: '2026 – Now',
    roles: [{ title: 'Senior Data Engineer', period: 'Nov 2026 – Present', location: 'Glendale, California' }],
    headline: 'Building the data behind the stories.',
    story:
      'I design Silver and Gold models in Snowflake with dbt for Disney’s Marketing Research & Analytics platform, turning Bronze data into analytics-ready, trusted answers about titles, seasons and releases.',
    stats: [
      { value: 'B → S → G', label: 'multi-layer transformation framework' },
      { value: '4', label: 'IMDb entities modeled: titles, seasons, episodes, release dates' },
      { value: '1', label: 'trusted season-release model for DTR and DTF reporting' },
      { value: 'Databricks → Snowflake', label: 'legacy workflows modernized' },
    ],
    missions: [
      { code: 'M-01', title: 'Silver & Gold in Snowflake', text: 'dbt and SQL models that turn Bronze datasets into analytics-ready structures for R&A.' },
      { code: 'M-02', title: 'The layer framework', text: 'Standard structures, reusable transformations and shared business logic from Bronze to Gold.' },
      { code: 'M-03', title: 'IMDb universe', text: 'Titles, seasons, episodes and release dates with keys, relationships and quality checks.' },
      { code: 'M-04', title: 'One release truth', text: 'A central season-release model and Gold views that align DTR and DTF reporting.' },
      { code: 'M-05', title: 'Clean the timeline', text: 'Fixes for inconsistencies, historical corrections and content classification, fully traceable.' },
      { code: 'M-06', title: 'Next-gen ingestion', text: 'Evaluated JSON vs Parquet for WaveMetrix UGC API data on scale, performance and cost.' },
    ],
    tech: ['Snowflake', 'dbt', 'SQL', 'Databricks', 'GitLab', 'Data modeling'],
  },
  {
    id: 'dhs',
    index: '02',
    company: 'Los Angeles County Department of Health Services',
    shortName: 'LA County DHS',
    industry: 'Healthcare',
    world: 'health',
    years: '2025 – 2026',
    roles: [{ title: 'Principal Information Systems Analyst', period: 'Sep 2025 – Nov 2026', location: 'Los Angeles, California' }],
    headline: 'Healthcare files, turned into data people trust.',
    story:
      'On an Azure lakehouse I followed health plan EDI files and clinical documents from Oracle through Bronze, Silver and Gold to reporting, making every load safe to run again.',
    stats: [
      { value: '1.4M', label: 'members in Gold coverage periods' },
      { value: '57M', label: 'clinical documents rebuilt', note: 'staging · 3.9 TiB in ~29 h' },
      { value: '50 → 900', label: 'files per second', note: 'DEV' },
      { value: '159', label: 'tables re-clustered, 596 GB', note: 'staging' },
    ],
    tech: ['Azure Synapse', 'PySpark', 'Delta Lake', 'Azure Data Factory', 'ADLS Gen2', 'Purview'],
  },
  {
    id: 'xtrium',
    index: '03',
    company: 'XTRIUM',
    shortName: 'XTRIUM',
    industry: 'AI-driven products',
    world: 'ai',
    years: '2025',
    roles: [{ title: 'Senior Data Engineer', period: 'Jan 2025 – Sep 2025', location: 'United States' }],
    headline: 'Feeding the models.',
    story: 'I collected and validated training data for AI products, so what reached the models was plentiful, structured and correct.',
    stats: [
      { value: '10K+', label: 'records a day for model training' },
      { value: '10+', label: 'AI model modules served' },
      { value: '30%', label: 'better validation accuracy' },
    ],
    tech: ['Python', 'Selenium', 'SQL', 'Tableau'],
  },
  {
    id: 'asu',
    index: '04',
    company: 'Arizona State University',
    shortName: 'ASU',
    industry: 'Graduate study',
    world: 'campus',
    years: '2023 – 2024',
    roles: [
      { title: 'Graduate Student Assistant', period: 'Jan 2024 – Dec 2024', location: 'Tempe, Arizona' },
      { title: 'Food Service Support Associate', period: 'Aug 2023 – Nov 2023', location: 'Tempe, Arizona', note: 'Part time' },
    ],
    headline: 'A master’s degree, and a sharper toolkit.',
    story: 'I moved to the US for an M.S. in Information Technology and finished with a perfect GPA while working on campus.',
    stats: [{ value: '4.0', label: 'GPA, M.S. Information Technology' }],
    tech: ['AWS', 'MySQL', 'Tableau'],
  },
  {
    id: 'accenture',
    index: '05',
    company: 'Accenture',
    shortName: 'Accenture',
    industry: 'Enterprise technology',
    world: 'enterprise',
    years: '2020 – 2022',
    roles: [
      { title: 'Data Engineer', period: 'Jul 2021 – Dec 2022', location: 'Hyderabad, India' },
      { title: 'Application Development Associate', period: 'Dec 2020 – Jun 2021', location: 'Chennai, India' },
    ],
    headline: 'Enterprise systems, at enterprise scale.',
    story: 'Two years running the data layer behind large business processes, from SQL logic and integration packages to a migration onto Azure.',
    stats: [
      { value: '20+', label: 'departments served' },
      { value: '50+', label: 'SSIS packages maintained' },
      { value: '30%', label: 'faster transfers to Azure' },
    ],
    tech: ['SQL Server', 'Apache Spark', 'SSIS', 'SSRS', 'Azure'],
  },
  {
    id: 'netcon',
    index: '06',
    company: 'Netcon Technologies',
    shortName: 'Netcon',
    industry: 'Analytics & reporting',
    world: 'insight',
    years: '2020',
    roles: [{ title: 'Data Engineer', period: 'Jan 2020 – Jun 2020', location: 'Hyderabad, India' }],
    headline: 'Where data first turned into decisions.',
    story: 'My first role in data: I turned business data into the dashboards senior management used to decide.',
    stats: [
      { value: '10+', label: 'business units supported' },
      { value: '15+', label: 'Tableau dashboards' },
    ],
    tech: ['SQL', 'Python', 'Tableau'],
  },
];
