import type { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "campus-aacharya",
    company: "Campus Aacharya",
    role: "Intern (MERN Stack)",
    dateRange: "December 2025",
    location: "Remote / Internship",
    projectTitle: "Blood Bank Management System",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "REST APIs",
    ],
    contributions: [
      "Developed the full-stack Blood Bank Management System connecting blood donors and recipients on a unified MERN architecture.",
      "Implemented RESTful backend endpoints with Node.js, Express.js, and MongoDB to manage blood group inventory, donor registration, and emergency requests.",
      "Built the responsive React.js interface with React Router, Axios API integration, an administrative dashboard, and JWT-authenticated user flows.",
    ],
  },
];
