// Projects, carried over from the previous portfolio and the resume.
import spotify from '../assets/img/proj-spotify.webp';
import spotifyArch from '../assets/img/proj-spotify-arch.webp';
import insurance from '../assets/img/proj-insurance.webp';
import course from '../assets/img/proj-course.webp';
import bloodbank from '../assets/img/proj-bloodbank.webp';
import portfolioV1 from '../assets/img/proj-portfolio-v1.webp';

export type ArtKind = 'dashboard' | 'stream';

export interface Project {
  id: string;
  title: string;
  category: string;
  year?: string;
  summary: string;
  details: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  art?: ArtKind;
  gallery?: { src: string; alt: string; caption: string; light?: boolean }[];
  architectureFlow?: string;
  link?: { href: string; label: string };
  size: 'xl' | 'lg' | 'md';
}

export const projects: Project[] = [
  {
    id: 'spotify',
    title: 'Spotify Data Pipeline',
    category: 'Cloud data engineering',
    year: '2024',
    summary: 'A serverless AWS pipeline that ingests, transforms and warehouses Spotify data in an S3 data lake.',
    details: [
      'Built an AWS serverless data pipeline with Lambda, Glue and S3, cutting data ingestion latency by 40%.',
      'Orchestrated automated ETL with AWS Glue for extraction, cleansing and storage in an S3 data lake.',
      'Integrated a Glue Crawler and Athena for dynamic schema generation and SQL querying.',
    ],
    tech: ['AWS Lambda', 'AWS Glue', 'Amazon S3', 'Athena', 'CloudWatch', 'Python'],
    image: spotify,
    imageAlt: 'A tablet showing a music streaming app on a dark desk',
    gallery: [
      { src: spotifyArch, alt: 'AWS architecture diagram: Spotify API, Lambda extract, S3 raw, Lambda transform, S3 transformed, Glue Crawler, Data Catalog and Athena', caption: 'Extract, transform, load on AWS', light: true },
    ],
    architectureFlow: 'spotify',
    link: { href: 'https://github.com/praveenkumarsiddela/Spotify-Data-Pipeline', label: 'View on GitHub' },
    size: 'xl',
  },
  {
    id: 'insurance',
    title: 'Insurance Policy Data System',
    category: 'Database engineering',
    year: '2023',
    summary: 'A relational system for insurance policies and claims, with automation in SQL and a React interface.',
    details: [
      'Engineered a relational database with MySQL to manage policy and claim data.',
      'Used stored procedures and triggers to automate claims processes, reducing manual data entry errors by 30%.',
      'Worked with a team on a React.js web interface for real-time data access.',
      'Created a policy sales dashboard in Tableau for monitoring and analysis.',
    ],
    tech: ['MySQL', 'SQL', 'React', 'Tableau'],
    image: insurance,
    imageAlt: 'Admin dashboard of the insurance management system with policy and category counts',
    link: { href: 'https://github.com/praveenkumarsiddela/Insurance-Policy-Database-Management-System', label: 'View on GitHub' },
    size: 'lg',
  },
  {
    id: 'sales',
    title: 'Sales Dashboard',
    category: 'Business intelligence',
    summary: 'An interactive Tableau dashboard for real-time sales monitoring across multiple data sources.',
    details: [
      'Integrated multiple data sources into one view of sales performance and trends.',
      'Gave stakeholders a way to track sales metrics and adjust strategy from the data.',
    ],
    tech: ['Tableau', 'SQL'],
    art: 'dashboard',
    link: { href: 'https://github.com/praveenkumarsiddela/Sales-Dashboard', label: 'View on GitHub' },
    size: 'md',
  },
  {
    id: 'course',
    title: 'Course Management System',
    category: 'Full-stack application',
    summary: 'A responsive web app that streamlines university course management.',
    details: [
      'Built with React.js and Node.js, with JWT authentication.',
      'Designed a MongoDB database for efficient data handling, increasing retrieval speed by 35%.',
      'Deployed on Heroku and collaborated in a 5-member team with Git and JIRA.',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Heroku'],
    image: course,
    imageAlt: 'Laptop on a desk showing the course management web application',
    link: { href: 'https://github.com/praveenkumarsiddela/COURSE-MANAGEMENT-SYSTEM', label: 'View on GitHub' },
    size: 'md',
  },
  {
    id: 'realtime',
    title: 'Real-time Data Analysis Platform',
    category: 'Data platform',
    summary: 'A scalable analysis platform on Apache Spark and SQL Server for near real-time business insight.',
    details: [
      'Built ETL processes on Apache Spark and SQL Server.',
      'Optimised query performance for faster processing and actionable insight for stakeholders.',
    ],
    tech: ['Apache Spark', 'SQL Server', 'ETL'],
    art: 'stream',
    link: { href: 'https://github.com/praveenkumarsiddela', label: 'GitHub profile' },
    size: 'md',
  },
  {
    id: 'bloodbank',
    title: 'Mobile Blood Bank',
    category: 'Android application',
    summary: 'An Android app that connects people with nearby blood donors and sends emergency messages.',
    details: [
      'Connects users with nearby donors to speed up emergency response.',
      'Explores how mobile technology can support public health and community care.',
    ],
    tech: ['Android', 'Java'],
    image: bloodbank,
    imageAlt: 'Screens of the Mobile Blood Bank app with donation requests',
    link: { href: 'https://github.com/praveenkumarsiddela', label: 'GitHub profile' },
    size: 'md',
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    category: 'Interactive experience',
    year: '2026',
    summary: 'The site you are on: a cinematic, accessible single-page experience built with React and TypeScript.',
    details: [
      'Rebuilt from a static template into React, TypeScript, Vite, Tailwind CSS and Motion, with a lazy-loaded Three.js scene.',
      'Respects reduced-motion settings, supports keyboard navigation and deploys to GitHub Pages with Actions.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Three.js'],
    image: portfolioV1,
    imageAlt: 'The hero of this portfolio: the name Praveen Siddela in large type beside a portrait and a red 3D data core',
    gallery: [{ src: portfolioV1, alt: 'The hero of this portfolio site', caption: 'This site: React, Vite, Tailwind, Motion and Three.js' }],
    link: { href: 'https://github.com/praveenkumarsiddela/OnlineCV', label: 'Source on GitHub' },
    size: 'md',
  },
];
