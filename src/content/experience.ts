// Career chapters, oldest first, so the journey builds to the present.
// Titles and dates come from the LinkedIn export. Highlights come from the
// resume PDF (earlier roles) and Praveen's knowledge base (LA County DHS).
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
  highlights: string[];
  stats?: Stat[];
  tech: string[];
}

export const chapters: Chapter[] = [
  {
    id: 'netcon',
    index: '01',
    company: 'Netcon Technologies',
    shortName: 'Netcon',
    industry: 'Analytics & reporting',
    world: 'insight',
    years: '2020',
    roles: [{ title: 'Data Engineer', period: 'Jan 2020 – Jun 2020', location: 'Hyderabad, India' }],
    headline: 'Where data first turned into decisions.',
    story:
      'My first role in data. I analysed business data with SQL and Python and turned it into dashboards that senior management used to make decisions.',
    highlights: [
      'Analysed data with SQL and Python with cross-functional teams, supporting strategy for 10+ business units.',
      'Presented insights from 15+ Tableau dashboards in regular meetings with senior management.',
    ],
    stats: [
      { value: '10+', label: 'business units supported' },
      { value: '15+', label: 'Tableau dashboards' },
    ],
    tech: ['SQL', 'Python', 'Tableau'],
  },
  {
    id: 'accenture',
    index: '02',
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
    story:
      'Two years building and running the data layer behind large business processes: SQL logic, integration packages, reporting, and a migration to Azure.',
    highlights: [
      'Engineered complex SQL queries, stored procedures, triggers and functions that improved business processes for 20+ departments.',
      'Designed and optimised SQL procedures with Apache Spark for health program eligibility determination, with 95% accuracy.',
      'Maintained 50+ SSIS packages for automated data integration and deployed 25+ SSRS reports.',
      'Led API efficiency during a data migration to Azure, cutting data transfer times by 30% and improving system performance by 20%.',
    ],
    stats: [
      { value: '50+', label: 'SSIS packages maintained' },
      { value: '25+', label: 'SSRS reports deployed' },
      { value: '30%', label: 'faster transfers to Azure' },
    ],
    tech: ['SQL Server', 'T-SQL', 'Apache Spark', 'SSIS', 'SSRS', 'Azure'],
  },
  {
    id: 'asu',
    index: '03',
    company: 'Arizona State University',
    shortName: 'ASU',
    industry: 'Graduate study',
    world: 'campus',
    years: '2023 – 2024',
    roles: [
      { title: 'Graduate Student Assistant', period: 'Jan 2024 – Dec 2024', location: 'Tempe, Arizona' },
      {
        title: 'Food Service Support Associate',
        period: 'Aug 2023 – Nov 2023',
        location: 'Tempe, Arizona',
        note: 'Part time',
      },
    ],
    headline: 'A master’s degree, and a sharper toolkit.',
    story:
      'I moved to the US for a Master of Science in Information Technology and finished with a 4.0 GPA, while working on campus. Coursework projects took me into cloud pipelines on AWS and relational database design.',
    highlights: [
      'M.S. in Information Technology, 4.0 / 4.0 GPA.',
      'Built a serverless Spotify data pipeline on AWS (Lambda, Glue, S3, Athena).',
      'Built an insurance policy and claims database system with MySQL and a Tableau sales dashboard.',
    ],
    stats: [{ value: '4.0', label: 'GPA, M.S. Information Technology' }],
    tech: ['AWS Lambda', 'AWS Glue', 'Amazon S3', 'Athena', 'MySQL', 'Tableau'],
  },
  {
    id: 'xtrium',
    index: '04',
    company: 'XTRIUM',
    shortName: 'XTRIUM',
    industry: 'AI-driven products',
    world: 'ai',
    years: '2025',
    roles: [{ title: 'Senior Data Engineer', period: 'Jan 2025 – Sep 2025', location: 'United States' }],
    headline: 'Feeding the models.',
    story:
      'Data work for AI: collecting training data at volume, structuring it for many model modules, and making sure what reached the models was valid.',
    highlights: [
      'Built a Python and Selenium web scraper that extracts 10K+ records a day for AI model training, increasing data retrieval speed by 30%.',
      'Designed SQL relational databases that store structured data for 10+ AI model modules.',
      'Proposed and implemented automated data validation with SQL and Python, improving accuracy by 30% and reducing manual effort.',
      'Built Tableau dashboards to track validation results, reducing reporting errors by 30%.',
    ],
    stats: [
      { value: '10K+', label: 'records a day' },
      { value: '10+', label: 'AI model modules' },
    ],
    tech: ['Python', 'Selenium', 'SQL', 'Tableau'],
  },
  {
    id: 'dhs',
    index: '05',
    company: 'Los Angeles County Department of Health Services',
    shortName: 'LA County DHS',
    industry: 'Healthcare',
    world: 'health',
    years: '2025 – 2026',
    roles: [
      {
        title: 'Principal Information Systems Analyst',
        period: 'Sep 2025 – Nov 2026',
        location: 'Los Angeles, California',
      },
    ],
    headline: 'Turning healthcare files into data people can trust.',
    story:
      'On an Azure data platform I followed data from where it starts to where people use it: health plan EDI files and clinical documents from Oracle, through Bronze, Silver and Gold, to reporting.',
    highlights: [
      'Replaced manual downloads with Azure Data Factory pipelines that pull new health plan files from SFTP every morning, skip anything already loaded, and keep secrets in Key Vault.',
      'Built one metadata-driven PySpark notebook that flattens every EDI type: mapping files decide what it reads, so a new field is a mapping change, not new code.',
      'Loaded Bronze Delta tables where each file loads exactly once, kept change history in Silver with SCD Type 2, and built Gold coverage periods for about 1.4 million members.',
      'Built the Synapse pipeline that rebuilds clinical documents from Oracle (Cerner Millennium) and took it from about 50 to about 900 files a second in DEV. The extraction framework is a teammate’s; my part there was the source analysis, early design and a nine-stage setup runbook.',
      'Built a reusable failure logger so a failed child pipeline now raises an alert, and a one-call recovery method with Delta history and RESTORE to undo a bad source file.',
      'Rolled out Delta liquid clustering through a config-driven notebook and documented tables and patient-data columns in Microsoft Purview.',
    ],
    stats: [
      { value: '1.4M', label: 'members in Gold coverage periods' },
      { value: '57M', label: 'clinical documents rebuilt', note: 'staging · 3.9 TiB in ~29 h' },
      { value: '50 → 900', label: 'files per second', note: 'DEV' },
      { value: '159', label: 'tables re-clustered, 596 GB', note: 'staging' },
    ],
    tech: ['Azure Synapse', 'PySpark', 'Spark SQL', 'Delta Lake', 'Azure Data Factory', 'ADLS Gen2', 'Key Vault', 'Purview', 'X12 EDI'],
  },
  {
    id: 'disney',
    index: '06',
    company: 'The Walt Disney Company',
    shortName: 'Disney',
    industry: 'Entertainment',
    world: 'cinema',
    years: '2026 – Now',
    roles: [{ title: 'Senior Data Engineer', period: 'Nov 2026 – Present', location: 'Glendale, California' }],
    headline: 'The next chapter.',
    story:
      'I am now a Senior Data Engineer at The Walt Disney Company. I carry the method more than the tools: understand the source, make every load safe to run again, check real data before trusting a result, and find the real cause before tuning anything.',
    highlights: [],
    tech: [],
  },
];
