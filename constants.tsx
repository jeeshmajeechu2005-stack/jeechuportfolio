
import { Education, Skill, Certification, PersonalInfo } from './types';

export const PERSONAL_INFO: PersonalInfo = {
  name: "JEESHMA C",
  phone: "+91 94958 79859",
  email: "jeeshmac27@gmail.com",
  objective: "To obtain a position where I can apply my programming, problem-solving and analytical skills, while contributing to real-time software solutions and continuously learning modern technologies.",
  dob: "25/07/2005",
  gender: "Female",
  languages: ["English", "Malayalam", "Tamil", "Hindi"],
  address: "Kannimari(ho), Kannimari(po), Palakkad, Kerala-678534"
};

export const EDUCATIONS: Education[] = [
  {
    degree: "BSc Computer Science (Pursuing)",
    institution: "Nallamuthu Gounder Mahalingam College",
    location: "Affiliated to Bharathiyar University, Coimbatore",
    percentage: "68.8%",
    period: "Ongoing"
  },
  {
    degree: "Higher Secondary",
    institution: "KKM Higher Secondary School",
    location: "Vandithavalam, Palakkad",
    percentage: "68.9%",
    period: "Completed"
  },
  {
    degree: "SSLC",
    institution: "KKM Higher Secondary School",
    location: "Vandithavalam, Palakkad",
    percentage: "Passed",
    period: "Completed"
  }
];

export const SKILLS: Skill[] = [
  { name: "C", level: 75, category: "Programming" },
  { name: "C++", level: 70, category: "Programming" },
  { name: "Python", level: 85, category: "Programming" },
  { name: "Java", level: 65, category: "Programming" },
  { name: "HTML", level: 90, category: "Web" },
  { name: "SQL", level: 75, category: "Database" },
  { name: "MS Word", level: 95, category: "Tools" },
  { name: "MS Excel", level: 85, category: "Tools" },
  { name: "PowerPoint", level: 90, category: "Tools" },
  { name: "Communication", level: 85, category: "Soft Skills" },
  { name: "Teamwork", level: 90, category: "Soft Skills" },
  { name: "Problem Solving", level: 80, category: "Soft Skills" },
  { name: "Time Management", level: 85, category: "Soft Skills" }
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Python for Data Science", issuer: "NPTEL", score: "58%", date: "July-Oct 2025" },
  { title: "Data Visualization using Power BI", issuer: "Value Added Course" },
  { title: "Cloud-Based Office Automation", issuer: "Value Added Course" },
  { title: "Python and HTML", issuer: "Spoken Tutorial IIT Bombay" }
];

export const EXTRA_CURRICULAR = [
  {
    title: "NCC Cadet",
    org: "27(k) BN NCC PALAKKAD, KKM HS School Vandithavalam",
    desc: "Participated in various camps, parade training, and social service activities. Gained skills in discipline, physical fitness, and team coordination."
  },
  {
    title: "Equal Opportunity Club",
    org: "Member",
    desc: "Active participant in club activities promoting inclusivity and equal opportunity."
  }
];
