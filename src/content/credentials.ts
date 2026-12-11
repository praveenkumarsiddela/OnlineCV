// Education from LinkedIn and the resume. Certifications and verification
// links from the previous portfolio; the last three come from LinkedIn only.

export const education = [
  {
    school: 'Arizona State University',
    degree: 'Master of Science, Information Technology',
    period: 'Jan 2023 – Dec 2024',
    place: 'Tempe, Arizona',
    detail: 'GPA 4.0 / 4.0',
  },
  {
    school: 'Vasavi College of Engineering',
    degree: 'Bachelor of Engineering, Computer Science and Engineering',
    period: 'Graduated Sep 2020',
    place: 'Hyderabad, India',
    detail: 'GPA 7.68 / 10',
  },
];

export interface Cert {
  name: string;
  issuer: string;
  mark: 'aws' | 'microsoft' | 'oracle' | 'course';
  href?: string;
  year?: string;
}

export const certifications: Cert[] = [
  { name: 'Fundamentals of Generative AI', issuer: 'Microsoft', mark: 'microsoft', year: '2024', href: 'https://learn.microsoft.com/api/achievements/share/en-us/PraveenKumarSiddelaStudent-0929/KL4HVJDB?sharingId=61850AC4332467D5' },
  { name: 'Fundamentals of Azure AI services', issuer: 'Microsoft', mark: 'microsoft', href: 'https://learn.microsoft.com/en-us/users/praveenkumarsiddelastudent-0929/achievements/nzw38whf' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services', mark: 'aws', year: '2024', href: 'https://www.credly.com/badges/d559a46e-fd82-41b4-baee-b815414ff6ab/linked_in_profile' },
  { name: 'AWS Academy Cloud Security Foundations', issuer: 'Amazon Web Services', mark: 'aws', year: '2024', href: 'https://www.credly.com/badges/8fc45318-b987-40ef-9248-15d1ae6574ba/linked_in_profile' },
  { name: 'AWS Academy Cloud Operations', issuer: 'Amazon Web Services', mark: 'aws', href: 'https://www.credly.com/badges/1947952e-b96e-425f-863a-85a67bef580a/linked_in_profile' },
  { name: 'AWS Educate Getting Started with Databases', issuer: 'Amazon Web Services', mark: 'aws', href: 'https://www.credly.com/badges/d917c8fa-0443-4c9d-b024-c5f3146f1de9/linked_in_profile' },
  { name: 'Oracle Cloud Infrastructure Foundations 2021 Certified Associate', issuer: 'Oracle', mark: 'oracle', year: '2023', href: 'https://www.credly.com/badges/1bb8206e-5511-4703-9e01-26f80e28e1d4/linked_in_profile' },
  { name: 'Microsoft Certified: Power Platform Fundamentals', issuer: 'Microsoft', mark: 'microsoft', year: '2022', href: 'https://www.credly.com/badges/2a84b234-15eb-4060-9f6f-2fd19798cc76/linked_in_profile' },
  { name: 'Programming, Data Structures and Algorithms Using Python', issuer: 'Course certificate', mark: 'course' },
  { name: 'Database Management Systems', issuer: 'Course certificate', mark: 'course' },
  { name: 'Introduction to Internet of Things', issuer: 'Course certificate', mark: 'course' },
];
