export const personal = {
  name: "Manoj Chandra Kompalli",
  title: "Senior Software Engineer · Full-Stack & Data Integration",
  tagline:
    "12+ years building scalable web and enterprise applications across government and higher education.",
  email: "iammanojchandra@gmail.com",
  phone: "757-472-1198",
  linkedin: "https://linkedin.com/in/manojkompalli",
  github: "https://github.com/manojchandrak",
  resumeFile: "/portfolio/resume.pdf",
  summary:
    "Software engineer with over 12 years of experience in data integration, ETL and web application " +
    "development for the federal government and universities. As a federal contractor at the U.S. Census " +
    "Bureau for 3+ years, I led the move of a legacy SAS Imports and Exports trade application to a Vue.js " +
    "single-page application backed by Python FastAPI REST services, converting SAS datasets into relational " +
    "tables and models. At Old Dominion University, I integrated Ellucian Banner course and enrollment data " +
    "with the ODU portal and the Online Virginia Network through REST and SOAP based APIs. Strong SQL and " +
    "relational data modeling on PostgreSQL, Oracle and MySQL; hands-on with Vue.js and React front ends, " +
    "Python (FastAPI), Laravel and Java microservices, Docker, CI/CD, AWS (ECS, Lambda, API Gateway, RDS, S3), " +
    "OpenAPI/Swagger documented APIs, Okta SSO and OAuth2, in Agile teams.",
};

export const skillGroups = [
  {
    label: "Data Integration",
    items: [
      "Ellucian Banner (integration)", "Informatica (working knowledge)", "ETL / ELT", "Data mapping & transformation",
      "Data validation", "REST & SOAP APIs", "SQL",
    ],
  },
  {
    label: "Python & Back-End",
    items: [
      "Python (FastAPI, ETL scripting)", "Laravel (PHP)", "Java (microservices, JPA/Hibernate, Apache Kafka)",
      "Node.js (Express)", "REST APIs", "GraphQL", "OpenAPI / Swagger", "JSON",
    ],
  },
  {
    label: "Front-End",
    items: ["Vue.js (2/3)", "JavaScript (ES6+)", "React", "Angular", "AngularJS", "HTML5 / CSS3", "Bootstrap", "AJAX", "AG Grid"],
  },
  {
    label: "Data Modeling & Databases",
    items: [
      "Relational data modeling", "ORM (Eloquent, JPA/Hibernate)", "Schema migrations", "PostgreSQL", "Oracle", "MySQL",
      "Couchbase", "SAS-to-relational migration",
    ],
  },
  {
    label: "Cloud & CI/CD",
    items: ["AWS (ECS, Lambda, API Gateway, RDS, S3, EC2, Aurora, IAM)", "Docker", "Jenkins", "Argo", "Node-RED", "Git", "TFS", "Pipelines as code"],
  },
  {
    label: "Security & Authentication",
    items: ["Okta", "SSO", "OAuth2.0", "JWT", "Secure coding", "Federal security & WCAG accessibility"],
  },
  {
    label: "Practices & Tools",
    items: ["Agile / Scrum", "Jira", "Design documentation", "Requirements discovery", "Code reviews", "Linux shell scripting", "PHPUnit", "Vite"],
  },
  { label: "CMS", items: ["Drupal 9", "Adobe Experience Manager (AEM)", "WordPress"] },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Senior Software Engineer",
    company: "Qualtryx LLC — Federal Contractor, U.S. Census Bureau",
    period: "Mar 2023 – Oct 2026",
    highlights: [
      "Led the modernization of legacy SAS applications into secure, scalable web applications, starting in 2023 with the move of internal trade applications from SAS to Laravel and Vue.js, working with analysts and business stakeholders to turn long-standing SAS logic into maintainable, tested application features.",
      "Modernized the federal Imports and Exports trade application from SAS into a Vue.js single-page application on containerized services; moved AG Grid dashboards from client-side to server-side data loading, cutting initial load time by about 80% on large datasets.",
      "Designed the original Laravel backend and data-access layer on Oracle, then built the containerized version 2 with the backend APIs redone on Python FastAPI, keeping the same API contracts and documenting each API with OpenAPI/Swagger; improved API response time by about 35%.",
      "Built Python data-transformation scripts that convert SAS datasets and load them into Oracle and later PostgreSQL tables, keeping them current with the latest SAS data; moving off SAS datasets cut report and query time by about 70%.",
      "Designed the data model: normalized relational tables and ORM models with keys, relationships and migrations behind the REST API, and validated migrated data against legacy SAS outputs with business analysts before release.",
      "Built another trade application for the end-to-end trade process with the same Vue.js, Python and relational-model approach, and used React for the separate Recode application's front end.",
      "Led front-end development for multiple internal Vue.js modules with data-heavy screens and forms, and tuned queries and API responses so they loaded smoothly.",
      "Designed and built Java microservices for data transformation of large input files, using JPA/Hibernate for data access and Apache Kafka for events between services.",
      "Migrated version 2 of the containerized application from on-premise to AWS using ECS, Lambda, API Gateway, RDS, S3 and IAM.",
      "Orchestrated CI/CD pipelines as code: translated design specs into Node-RED workflows, built Docker images, deployed through Jenkins to UAT and staging, monitored release health in Argo, and wrote PHPUnit tests.",
      "Built Okta Single Sign-On (SSO) and OAuth2 authentication into the modernized applications, followed federal security and accessibility mandates, and maintained design and architecture documentation.",
      "Worked in Agile sprints in Jira: joined requirements discussions with the customer, documented data mappings and workflows, wrote test plans and test cases, and supported end users through tickets and documentation.",
    ],
  },
  {
    role: "Web / Mobile Developer",
    company: "Old Dominion University",
    period: "Oct 2016 – Feb 2023",
    highlights: [
      "Architected and built RESTful services and web interfaces for university-wide platforms, including the ODU Mobile App and the Online Virginia Network.",
      "Integrated Ellucian Banner course and enrollment data with the ODU portal and the Online Virginia Network, consuming and building OAuth2-secured REST and SOAP based APIs, mapping and transforming data between systems and troubleshooting integration issues across MySQL and the application layer.",
      "Built web applications with Python back-end services and REST APIs, alongside Node.js and Laravel services for form systems and mobile integrations.",
      "Built Angular and React front ends and reusable UI components, and developed personalized student dashboard modules with secure OAuth2-based service integrations.",
      "Led CMS development with Drupal 9 and Adobe Experience Manager to improve accessibility (WCAG) and streamline publishing workflows.",
      "Containerized web services with Docker and deployed through Jenkins to UAT and staging, working in Agile sprints.",
    ],
  },
  {
    role: "Graduate Assistant — Student Web Developer",
    company: "Old Dominion University",
    period: "Jan 2015 – Sep 2016",
    highlights: [
      "Built AngularJS front ends and PHP/Zend back ends for the University App Store, including user feedback features.",
      "Developed key modules for the MRA application, including login, survey enrollment, push notifications and secure API endpoints.",
    ],
  },
  {
    role: "Programmer Analyst",
    company: "Cognizant Technology Solutions",
    period: "Oct 2013 – Dec 2014",
    highlights: [
      "Delivered .NET-based internal enterprise tools, including employee registration, room booking and job portals.",
      "Wrote optimized stored procedures, contributed to data migration initiatives, and worked in Agile/Scrum teams with developers, testers and business users.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Old Dominion University, Norfolk, VA",
    period: "Aug 2016",
    detail: "GPA: 3.6 / 4.0",
  },
  {
    degree: "Bachelor of Technology in Electronics and Computers",
    school: "Sreenidhi Institute of Science & Technology, JNTU, India",
    period: "May 2013",
    detail: "GPA: 3.5 / 4.0",
  },
];

export interface Project {
  name: string;
  description: string;
  tech: string;
  url: string;
  /** GitHub repo URL, when `url` points somewhere else (e.g. a live site). */
  repo?: string;
}

export const projects: Project[] = [
  {
    name: "job-agent",
    description:
      "A CLI that fetches job listings across RemoteOK, WeWorkRemotely, The Muse, Adzuna, Greenhouse, and Lever, " +
      "filters them against a personal profile, tracks application status, and autofills Greenhouse/Lever " +
      "application forms — plus cross-checks companies against H-1B sponsorship history.",
    tech: "TypeScript, Node.js, Playwright",
    url: "https://github.com/manojchandrak/job-agent",
  },
  {
    name: "Chess Game Analyzer",
    description:
      "Free web app (mychessanalyzer.com) that reviews Lichess and Chess.com games with Stockfish in the browser. " +
      "Backed by Supabase PostgreSQL with row-level security, email/Google/GitHub sign-in and an installable offline PWA. " +
      "Ships through a GitHub Actions pipeline that lints, runs hundreds of Vitest tests and deploys on every merge behind branch protection.",
    tech: "TypeScript, React, Vite, Stockfish (WASM), Supabase",
    url: "https://mychessanalyzer.com",
    repo: "https://github.com/manojchandrak/chess-analyzer",
  },
  {
    name: "PlaceDetectorREST",
    description: "A REST API service for place/location detection.",
    tech: "JavaScript",
    url: "https://github.com/manojchandrak/PlaceDetectorREST",
  },
  {
    name: "PCCP",
    description:
      "An ASP.NET Web Forms application with user registration, login, and content upload/management features.",
    tech: "ASP.NET, C#",
    url: "https://github.com/manojchandrak/PCCP",
  },
];
