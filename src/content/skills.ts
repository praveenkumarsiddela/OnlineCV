// Technology universe. Levels follow Praveen's knowledge base exactly
// ("Hands-on", "Worked with", "Know the concepts", "Studied"). Tools from
// earlier roles carry the role they were used in instead of a level.
// No percentages or ratings, on purpose.

export type Level = 'Hands-on' | 'Worked with' | 'Concepts' | 'Studied';

export interface Tech {
  name: string;
  short?: string;
  level?: Level;
  where: string;
  text: string;
}

export interface TechCategory {
  id: string;
  label: string;
  blurb: string;
  items: Tech[];
}

export const techCategories: TechCategory[] = [
  {
    id: 'snowflake',
    label: 'Snowflake & dbt',
    blurb: 'The modern analytics stack I build on at Disney.',
    items: [
      { name: 'Snowflake', level: 'Hands-on', where: 'Disney', text: 'Silver and Gold models for the Marketing Research & Analytics platform.' },
      { name: 'dbt', level: 'Hands-on', where: 'Disney', text: 'Reusable, tested transformations from Bronze to analytics-ready Gold.' },
      { name: 'Data modeling', short: 'Modeling', level: 'Hands-on', where: 'Disney, DHS', text: 'Conceptual, logical and physical models, like the IMDb titles, seasons and episodes model.' },
      { name: 'GitLab', level: 'Worked with', where: 'Disney', text: 'Version control and merge request workflows for every model change.' },
      { name: 'Databricks', level: 'Worked with', where: 'Disney', text: 'Legacy workflows I helped modernize toward a Snowflake-centric architecture.' },
    ],
  },
  {
    id: 'lakehouse',
    label: 'Azure Lakehouse',
    blurb: 'The platform I built on at LA County DHS, from landing zone to serving layer.',
    items: [
      { name: 'Azure Synapse', short: 'Synapse', level: 'Hands-on', where: 'LA County DHS', text: 'Notebooks for every processing step, from flattening EDI to rebuilding clinical documents.' },
      { name: 'Delta Lake', short: 'Delta', level: 'Hands-on', where: 'LA County DHS', text: 'MERGE, SCD Type 2, liquid clustering, OPTIMIZE and RESTORE across Bronze, Silver and Gold.' },
      { name: 'Azure Data Factory', short: 'ADF', level: 'Hands-on', where: 'LA County DHS', text: 'SFTP ingestion pipelines, triggers and config-driven copies.' },
      { name: 'ADLS Gen2', short: 'ADLS', level: 'Hands-on', where: 'LA County DHS', text: 'Landing and file storage as JSON, CSV and Parquet, plus rebuilt PDF and RTF documents.' },
      { name: 'Synapse Pipelines', short: 'Pipelines', level: 'Worked with', where: 'LA County DHS', text: 'A master pipeline running 16 child pipelines, with a reusable failure logger.' },
      { name: 'Serverless SQL', short: 'SQL Pool', level: 'Worked with', where: 'LA County DHS', text: 'Serves Gold tables to Power BI and quality reporting.' },
    ],
  },
  {
    id: 'processing',
    label: 'Processing & Code',
    blurb: 'Languages and engines I write transformation logic in.',
    items: [
      { name: 'PySpark', level: 'Hands-on', where: 'LA County DHS', text: 'Metadata-driven notebooks, business rules and document reconstruction at scale.' },
      { name: 'Spark SQL', level: 'Hands-on', where: 'LA County DHS', text: 'Business rules that turn plan codes into one clear enrollment status.' },
      { name: 'Python', level: 'Hands-on', where: 'DHS, XTRIUM, Netcon', text: 'From scrapers and validation jobs to a shared team library I packaged for the Spark pool.' },
      { name: 'SQL', where: 'Every role', text: 'Stored procedures, triggers, functions and relational schema design.' },
      { name: 'Apache Spark', short: 'Spark', where: 'Accenture, DHS', text: 'Distributed processing, from eligibility procedures to large backfills.' },
      { name: 'Java', where: 'Resume', text: 'Part of my programming toolkit alongside Python and SQL.' },
    ],
  },
  {
    id: 'modeling',
    label: 'Data Design',
    blurb: 'How the data is shaped so people can trust it.',
    items: [
      { name: 'Medallion architecture', short: 'Medallion', level: 'Hands-on', where: 'LA County DHS', text: 'Bronze for raw loads, Silver for rules and history, Gold for reporting.' },
      { name: 'SCD Type 2', short: 'SCD2', level: 'Hands-on', where: 'LA County DHS', text: 'Silver keeps the history of every enrollment status change.' },
      { name: 'Metadata-driven design', short: 'Metadata', level: 'Hands-on', where: 'LA County DHS', text: 'Mapping files decide what a notebook reads, so a new field is a config change.' },
      { name: 'X12 EDI', short: 'EDI', level: 'Hands-on', where: 'LA County DHS', text: '834 enrollment, plus 999, 277CA and 835 claim files mapped to Bronze.' },
      { name: 'Dimensional modeling', short: 'Dimensional', level: 'Concepts', where: 'Concepts', text: 'Understood and applied in design discussions.' },
    ],
  },
  {
    id: 'ops',
    label: 'Ops & Governance',
    blurb: 'Keeping the platform healthy, secure and documented.',
    items: [
      { name: 'Performance tuning', short: 'Tuning', level: 'Hands-on', where: 'LA County DHS', text: 'Broadcast-join failures, slow logging steps and write bottlenecks traced to the real cause.' },
      { name: 'Microsoft Purview', short: 'Purview', level: 'Hands-on', where: 'LA County DHS', text: 'Documented tables and marked columns that hold patient information.' },
      { name: 'Azure DevOps & Git', short: 'DevOps', level: 'Worked with', where: 'LA County DHS', text: 'Feature branches, pull requests, wikis and DEV to STG promotion.' },
      { name: 'Key Vault', level: 'Worked with', where: 'LA County DHS', text: 'Secrets stay in Key Vault, never in a pipeline.' },
      { name: 'Managed identity', short: 'Identity', level: 'Worked with', where: 'LA County DHS', text: 'Service access without stored credentials.' },
      { name: 'CI/CD pipelines', short: 'CI/CD', level: 'Concepts', where: 'Concepts', text: 'Release flow concepts alongside Azure DevOps.' },
    ],
  },
  {
    id: 'cloud',
    label: 'AWS & Integration',
    blurb: 'Cloud and integration tools from earlier roles and projects.',
    items: [
      { name: 'AWS Glue', short: 'Glue', where: 'Spotify pipeline', text: 'Automated ETL with Glue jobs and a Glue Crawler for schemas.' },
      { name: 'AWS Lambda', short: 'Lambda', where: 'Spotify pipeline', text: 'Serverless extraction and transformation steps.' },
      { name: 'Amazon S3', short: 'S3', where: 'Spotify pipeline', text: 'Raw and transformed zones of the data lake.' },
      { name: 'Amazon Athena', short: 'Athena', where: 'Spotify pipeline', text: 'SQL queries straight over the lake.' },
      { name: 'SSIS', where: 'Accenture', text: '50+ packages for automated data integration.' },
      { name: 'Selenium', where: 'XTRIUM', text: 'Scraping 10K+ records a day for model training.' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics & Apps',
    blurb: 'Where data meets the people who use it.',
    items: [
      { name: 'Tableau', where: 'Netcon, XTRIUM, ASU', text: 'Executive dashboards, validation tracking and sales monitoring.' },
      { name: 'SSRS', where: 'Accenture', text: '25+ operational reports deployed.' },
      { name: 'SQL Server', where: 'Accenture', text: 'Procedures, triggers and functions for 20+ departments.' },
      { name: 'MySQL', where: 'Insurance project', text: 'Relational design with procedures and triggers for policies and claims.' },
      { name: 'React', where: 'Projects', text: 'Front ends for the course and insurance management systems, and this site.' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Toolkit',
    blurb: 'The AI assistants and connectors in my daily engineering workflow.',
    items: [
      { name: 'Claude', where: 'Daily workflow', text: 'Pairing on code, design and docs: I direct the work, then run, test and correct it.' },
      { name: 'Claude Code', short: 'Claude Code', where: 'Daily workflow', text: 'Agentic coding in the terminal and the cloud, including this website.' },
      { name: 'Cursor', where: 'Daily workflow', text: 'AI-native editor for fast, reviewed changes.' },
      { name: 'MCP connectors', short: 'MCP', where: 'Daily workflow', text: 'Model Context Protocol servers that connect assistants to tools like GitHub, Drive and docs.' },
    ],
  },
];
