import logoLG from "@assets/logo/logoLG.png";
import logoAG from "@assets/logo/logoAG.png";
import logoMT from "@assets/logo/logoMT.png";
import logoRevoU from "@assets/logo/logoRevoU.png";
import {
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  FolderGit2,
  BadgeCheck,
  Mail,
} from "lucide-react";

export const navLinks = [
  { label: "About", href: "#about", icon: UserRound },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Experience", href: "#experience", icon: BriefcaseBusiness },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Certifications", href: "#certifications", icon: BadgeCheck },
  { label: "Contact", href: "#contact", icon: Mail },
];

const gpa = 3.66;
export const experiences = [
  {
    id: 1,
    role: "Software Engineer",
    company: "PT. LG Sinarmas Technology Solutions",
    companyShort: "LG Sinarmas",
    companyColor: "#c8002a",
    period: "Apr 2025 – Present",
    location: "Central Jakarta, ID",
    logo: logoLG,
    img: "/src/assets/photo/workLG.png",
    startDate: "2025-04", // ← YYYY-MM
    bullets: [
      "Developed back-end logic rules using BizActor, C#, and Java for smart factory systems.",
      "Developed MES for Electrode, Assembly, Formation, and Pack at PT. HLI Green Power (EV Battery).",
      "Maintained smart factory systems across international sites with LG Energy Solution and LG CNS.",
      "Represented GDC team to handle projects in Korea with LG CNS.",
      "Developed LG Sinarmas HRIS front-end using microfrontend architecture (React, TypeScript, Vite).",
      "Managed Customer Service Requests (CSR) including analysis, development, and testing.",
    ],
  },
  {
    id: 2,
    role: ".NET Developer",
    company: "PT. Astra Graphia Information Technology",
    companyShort: "AGIT – Bank Permata",
    companyColor: "#e87722",
    period: "Dec 2023 – Dec 2024",
    location: "South Jakarta, ID",
    logo: logoAG,
    img: "/src/assets/photo/workAG.png",
    startDate: "2023-12", // ← YYYY-MM
    bullets: [
      "Managed and resolved issues on the Permata Bank HR Millennium application.",
      "Collaborated with cross-functional IT teams to improve system performance and resolve incidents.",
      "Deployed web applications to production environments and conducted SIT and UAT documentation.",
      "Provided technical support for HR Millennium: Recruitment, Employee Management, Performance, and Learning modules.",
    ],
  },
  {
    id: 3,
    role: "Full-Stack Developer",
    company: "PT. Mattel Indonesia",
    companyShort: "Mattel Indonesia",
    companyColor: "#e1251b",
    period: "Aug 2022 – Aug 2023",
    location: "Jababeka Industrial Estate, ID",
    logo: logoMT,
    img: "/src/assets/photo/workMT.png",
    startDate: "2022-08", // ← YYYY-MM
    bullets: [
      "Developed automation systems for cost engineering workflows using VBA macros.",
      "Built a platform system to organize work processes using VB.NET and ASP.NET MVC.",
      "Developed platform division websites with HTML, CSS, JavaScript, ASP.NET MVC, and C#.",
      "Created data visualizations for monthly performance updates using Power BI with Power Query.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "Smart Factory MES",
    description:
      "Manufacture Execution System for EV Battery production at PT. HLI Green Power — Electrode, Assembly, Formation, and Pack.",
    tags: [".NET", "Java", "BizActor", "SQL Server", "Oracle"],
    year: "2025",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    name: "LG Sinarmas HRIS",
    description:
      "Modern HR Information System with microfrontend architecture for LG Sinarmas group-wide workforce management.",
    tags: ["React", "TypeScript", "Vite", "Microfrontend"],
    year: "2025",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    name: "HR Millennium – Bank Permata",
    description:
      "Enterprise HR application supporting Recruitment, Employee Management, Performance, and Learning modules.",
    tags: [".NET", "C#", "SQL Server", "ASP.NET MVC"],
    year: "2024",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    name: "Cost Model Web App",
    description:
      "Web app for calculating total hair cost for doll manufacturing at PT. Mattel Indonesia, streamlining cost engineering.",
    tags: [".NET", "ASP.NET MVC", "C#", "JavaScript"],
    year: "2023",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    name: "Division Platform Website",
    description:
      "Centralized platform to organize and manage work processes across manufacturing divisions.",
    tags: ["VB.NET", "ASP.NET MVC", "HTML", "CSS", "JavaScript"],
    year: "2022",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    name: "Point of Sales Website",
    description:
      "Full-featured POS web application for managing sales transactions, inventory, and reporting.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    year: "2021",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const certifications = [
  {
    id: 1,
    name: "Junior Mobile Programmer Training",
    org: "Vocational School Graduate Academy",
    year: "2022",
    logo: logoRevoU,
    color: "#4CAF50",
    bg: "#001a00",
  },
  {
    id: 2,
    name: "Software Engineering Course",
    org: "RevoU",
    year: "2023",
    logo: logoRevoU,
    color: "#FF6B35",
    bg: "#1a0900",
  },
  {
    id: 3,
    name: "Product Management Course",
    org: "RevoU",
    year: "2023",
    logo: logoRevoU,
    color: "#9C27B0",
    bg: "#0d001a",
  },
  {
    id: 4,
    name: "Data Analytics Course",
    org: "RevoU",
    year: "2023",
    logo: logoRevoU,
    color: "#2196F3",
    bg: "#00091a",
  },
];

export const techStack = [
  { name: "React", color: "#61dafb", icon: "react" },
  { name: "TypeScript", color: "#3178c6", icon: "typescript" },
  { name: "JavaScript", color: "#f7df1e", icon: "javascript" },
  { name: "Node.js", color: "#339933", icon: "nodedotjs" },
  { name: "Tailwind CSS", color: "#38bdf8", icon: "tailwindcss" },
  { name: "C#", color: "#9b4f96", icon: "csharp" },
  { name: ".NET", color: "#512bd4", icon: "dotnet" },
  { name: "Java", color: "#f89820", icon: "java" },
  { name: "HTML5", color: "#e34f26", icon: "html5" },
  { name: "CSS3", color: "#1572b6", icon: "css3" },
  { name: "SQL Server", color: "#cc2927", icon: "microsoftsqlserver" },
  { name: "Oracle", color: "#f80000", icon: "oracle" },
  { name: "Git", color: "#f05032", icon: "git" },
  { name: "GitHub", color: "#ffffff", icon: "github" },
  { name: "Power BI", color: "#f2c811", icon: "powerbi" },
  { name: "Vite", color: "#646cff", icon: "vite" },
];

// Pick the earliest startDate from all experiences
const earliestStart = experiences
  .map((e) => new Date(e.startDate + "-01"))
  .reduce((earliest, date) => (date < earliest ? date : earliest));

const now = new Date();
const totalMonths =
  (now.getFullYear() - earliestStart.getFullYear()) * 12 +
  (now.getMonth() - earliestStart.getMonth());
const yearsExperience = Math.floor(totalMonths / 12);

export const stats = [
  {
    value: `${yearsExperience}+`,
    label: "Years Experience",
  },
  {
    value: `${projects.length}+`,
    label: "Projects Delivered",
  },
  {
    value: `${techStack.length}+`,
    label: "Technologies",
  },
  {
    value: gpa.toFixed(2),
    label: "GPA / 4.00",
  },
];
