import telkom from '../assets/logo/company/telkom.png';
import upsense from '../assets/logo/company/upsense.png';
import dispora from '../assets/logo/company/dispora.png';
import petrolog from '../assets/logo/company/petrolog.png';

const DataExperience = [
    {
      id: 1,
      role: "IT Programmer",
      company: "PT Petrolog Indah",
      period: "Mar 2026 - Present",
      isCurrent: true,
      logo: petrolog,
      description: [
        "Build and maintain dashboard systems that support real-time monitoring of heavy equipment operations and performance metrics.",
        "Develop an AI-based chatbot to automate internal company knowledge, especially SOPs and operational rules.",
        "Design and implement integrations between existing company systems to make data flow more efficient."
      ],
      skills: ["Svelte", "Laravel", "PostgreSQL", "TailwindCSS", "Web Development", "AI Chatbot", "React", "NestJS"]
    },
    {
      id: 2,
      role: "IT Software Developer Intern",
      company: "PT UPSENSE Teknologi Indonesia",
      period: "Oct - Dec 2025",
      isCurrent: false,
      logo: upsense,
      description: [
        "Maintain and support Laravel-based web applications.",
        "Develop new features based on client requirements.",
        "Provide technical recommendations to improve functionality and user experience."
      ],
      skills: ["Laravel", "PHP", "MySQL", "NestJS", "React", "Golang", "Web Development"]
    },
    {
      id: 3,
      role: "Full-stack Developer Intern",
      company: "Telkom Indonesia",
      period: "Feb - Aug 2025",
      isCurrent: false,
      logo: telkom,
      description: [
        "Developed and maintained core components of an internal web-based dashboard for monitoring and managing contract data.",
        "Handled two full-stack website projects and one Telegram bot for contract reminders.",
        "Migrated more than 10,000 data entries to MySQL while maintaining data integrity and consistency."
      ],
      skills: ["React", "Node.js", "MySQL", "Telegram API"]
    },
    {
      id: 4,
      role: "IT Support",
      company: "UPTD DISPORA Provinsi Kalimantan Timur",
      period: "Feb - Apr 2024",
      isCurrent: false,
      logo: dispora,
      description: [
        "Conducted inventory audits and handled internal mail registration.",
        "Conceptualized and developed a web-based archive system to digitize organizational documents.",
        "Prepared and presented analysis of the latest regional regulations to staff and stakeholders."
      ],
      skills: ["IT Support", "Web Development", "Data Analysis"]
    },
  ];

export default DataExperience;