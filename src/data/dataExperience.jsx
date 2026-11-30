// src/data/dataExperience.jsx
import setdaLogo from "../assets/setda-logo.png";
import diskominfoLogo from "../assets/Diskominfo_Logo.png";
import telkomLogo from "../assets/telkom-logo.png";
import hmitLogo from "../assets/hmit.png";
import sreLogo from "../assets/sre-logo.png";
import azureLogo from "../assets/azure-logo.png";
import udemyLogo from "../assets/udemy-logo.png";
import codingStudioLogo from "../assets/coding-studio-logo.png";
import sanditelPreview from "../assets/Sanditel-Portfolio.png";
import webPortoPreview from "../assets/WebPorto.png";
import toeflItp from "../assets/toefl-itp-logo.jpeg";
import magangDiskominfo from "../assets/MagangDiskominfo6.png";

export const experienceList = [
     {
    id: "work-1",
    category: "Work",
    title: "Lecturer Assistant of IoT Intelligent Systems",
    organization: "Faculty of Informatics, Telkom University",
    location: "Bandung",
    period: "February 2026 – June 2026",
    logo: telkomLogo,
    summary:
      "Mentored undergraduate students in AI/ML data preprocessing, microcontroller protocols, and smart IoT system integration.",
    highlights: [
      "Assisted senior lecturers in delivering core concepts of Artificial Intelligence, Machine Learning, and Internet of Things (IoT) architectures to students.",
      "Guided and mentored students through data preprocessing, cleaning, and optimization phases for their IoT system projects.",
      "Evaluated student practical assignments, lab protocols, and embedded hardware configurations utilizing microcontrollers and communication protocols.",
      "Provided technical troubleshooting and advisory support for student-designed smart system integration.",
    ],
    deliverables: [
      "Practical Lab Assessment & Protocol Evaluation",
      "IoT Sensor & MQTT Communication Troubleshooting",
      "Data Preprocessing & Feature Engineering Mentoring",
    ],
    tools: ["Python", "ESP32", "MQTT", "Machine Learning", "Data Analytics", "IoT System Integration"],
    documentationImg: null,
  },
  {
    id: "work-2",
    category: "Work",
    title: "Backend Developer (Web Developer Project)",
    organization: "Sekretariat Daerah Pemerintah Provinsi Jawa Barat",
    location: "Bandung",
    period: "September 2025 – January 2026",
    logo: setdaLogo,
    summary:
      "Innovated a standardized digital governance framework within an internal enterprise platform to optimize employee performance reporting and IT asset maintenance.",
    highlights: [
      "Innovated a standardized digital governance framework within a full-scale internal enterprise platform to optimize employee performance reporting workflows and streamline IT asset maintenance governance.",
      "Architected and maintained clean, reusable, and scalable RESTful APIs using Laravel (PHP) alongside structured PostgreSQL/MySQL queries to ensure high-speed data processing and system reliability.",
      "Implemented strict Role-Based Access Control (RBAC) layers and structured approval workflows to safeguard sensitive government data assets and enforce cross-departmental accountability.",
    ],
    deliverables: [
      "Employee Daily Work Reporting Module (Laporan Harian Kinerja)",
      "IT Asset & Inventory Maintenance Tracking System (SANDITEL)",
      "Multi-role RBAC Authorization & Document Archiving API",
    ],
    tools: ["PHP (Laravel)", "PostgreSQL", "Role-Based Access Control", "RESTful API", "RBAC", "CI/CD"],
    documentationImg: sanditelPreview,
  },
  {
    id: "work-3",
    category: "Work",
    title: "Web Developer Internship",
    organization: "Dinas Komunikasi dan Informatika Provinsi Jawa Barat (Diskominfo Jabar)",
    location: "Bandung",
    period: "July 2025 – September 2025",
    logo: diskominfoLogo,
    summary:
      "Engineered dynamic data filtering, interactive analytics dashboards, and automated server maintenance for the internal ITSO web platform.",
    highlights: [
      "Developed, maintained, and optimized the ITSO internal web platform using Laravel (PHP), HTML, CSS, and JavaScript, ensuring cross-browser compatibility and responsive UI performance.",
      "Engineered dynamic multi-variable filtering and high-speed data rendering using jQuery DataTables and Chart.js to improve dashboard responsiveness.",
      "Managed secure web archival systems by integrating Role-Based Access Control (RBAC) and automated background Linux cron-jobs.",
    ],
    deliverables: [
      "Dynamic Multi-Variable DataTables Module",
      "Interactive Metric Visualization Dashboard (Chart.js)",
      "Automated Linux Cron-Job Archival Scripts",
    ],
    tools: ["Laravel", "JavaScript", "DataTables", "Chart.js", "RBAC", "Linux Cron"],
    documentationImg: magangDiskominfo,
  },
 
  {
    id: "org-1",
    category: "Organization",
    title: "Chairman (President)",
    organization: "Himpunan Mahasiswa Teknologi Informasi (HMIT) Telkom University",
    location: "Bandung",
    period: "2024 – 2026",
    logo: hmitLogo,
    summary:
      "Led strategic operations, financial budgeting, and cross-functional work programs for over 58 active committee members.",
    highlights: [
      "Served as Chief Executive Officer to lead, direct, and oversee strategic operations, financial budgeting, and work programs for over 58 active committee members.",
      "Spearheaded structural organizational reforms and strategic planning that increased student engagement and external institutional partnerships.",
      "Supervised execution of large-scale student events ensuring all milestones were achieved within deadlines and budgetary controls.",
    ],
    deliverables: [
      "Organizational Governance & Structural Reform",
      "Annual Budget Control & External Partnership Alignment",
    ],
    tools: ["Strategic Leadership", "Budget Management", "Stakeholder Negotiation", "Event Operations"],
    documentationImg: null,
  },
  {
    id: "org-2",
    category: "Organization",
    title: "Active Member",
    organization: "Society of Renewable Energy (SRE) — Telkom University",
    location: "Bandung",
    period: "2023 – 2024",
    logo: sreLogo,
    summary:
      "Participated in renewable energy study groups, sustainability frameworks, and green digital solution workshops.",
    highlights: [
      "Actively participated in focused study groups and workshops exploring renewable energy technologies and green digital solutions.",
      "Assisted in organizing student-led seminars and community awareness campaigns on energy conservation practices.",
    ],
    deliverables: ["Sustainability Workshop Participation", "Campus Energy Awareness Seminars"],
    tools: ["Green Technology", "Community Outreach", "Research Study Group"],
    documentationImg: null,
  },
  {
    id: "cert-1",
    category: "Certification & Training",
    title: "TOEFL ITP (Institutional Testing Program) Certification",
    organization: "One Stop English Education",
    location: "Bandung",
    period: "October 2026 – October 2028",
    logo: toeflItp,
    summary:
      "Achieved an overall score of 540 demonstrating strong proficiency in Listening, Structure, and Reading Comprehension.",
    highlights: [
      "Achieved a TOEFL ITP score of 540, demonstrating advanced proficiency in English language skills across listening, structure, and reading comprehension for professional and technical environments.",
    ],
    deliverables: ["Official TOEFL ITP Score Report (540)"],
    tools: ["Technical English", "Professional Communication"],
    documentationImg: null,
  },
  {
    id: "cert-2",
    category: "Certification & Training",
    title: "Artificial Intelligence Fundamentals (AI-900) — Azure AI",
    organization: "Elevaite AI by Microsoft & KOMDIGI",
    location: "Online",
    period: "February 2026 – April 2026",
    logo: azureLogo,
    summary:
      "Mastered core AI/ML concepts and Microsoft Azure AI services guided by Responsible AI governance principles.",
    highlights: [
      "Completed the preparation course for Azure AI Fundamentals (AI-900) organized by Elevaite AI in collaboration with Microsoft and KOMDIGI.",
      "Mastered core Artificial Intelligence and Machine Learning workloads implemented with Responsible AI principles.",
    ],
    deliverables: ["Azure AI-900 Preparation Credential"],
    tools: ["Microsoft Azure AI", "Responsible AI", "Machine Learning"],
    documentationImg: null,
  },
  {
    id: "cert-3",
    category: "Certification & Training",
    title: "Java Programming Intensive Bootcamp (64.5 Hours)",
    organization: "Udemy",
    location: "Online",
    period: "September 2024 – January 2025",
    logo: udemyLogo,
    summary:
      "Completed 64.5 hours of intensive training in Java Fundamentals, OOP, Exception Handling, and Standard Classes.",
    highlights: [
      "Finished a 64.5-hour intensive course covering Java Fundamentals, Object-Oriented Programming (OOP), exception handling, and Standard Classes.",
    ],
    deliverables: ["64.5-Hour Completion Certificate"],
    tools: ["Java", "OOP", "Data Structures"],
    documentationImg: null,
  },
  {
    id: "cert-4",
    category: "Certification & Training",
    title: "Full-Stack Web Development (Front-End & Laravel 9)",
    organization: "Coding Studio",
    location: "Online",
    period: "August 2024 – January 2025",
    logo: codingStudioLogo,
    summary:
      "Acquired end-to-end competencies in responsive front-end design and database-driven Laravel 9 architectures.",
    highlights: [
      "Completed comprehensive training encompassing Front-End Web Development fundamentals and advanced dynamic website architecture using the Laravel 9 framework.",
    ],
    deliverables: ["Front-End & Laravel 9 Certificates"],
    tools: ["Laravel 9", "HTML/CSS", "Relational Database"],
    documentationImg: null,
  },
];