import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used across systems, DSA, and application development",
    items: [
      { name: "Java", iconKey: "coffee" },
      { name: "C", iconKey: "terminal" },
      { name: "C++", iconKey: "cpu" },
      { name: "Python", iconKey: "code" },
      { name: "JavaScript", iconKey: "braces" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive interfaces, accessible semantic markup, and modern styling",
    items: [
      { name: "HTML", iconKey: "file-code" },
      { name: "CSS", iconKey: "palette" },
      { name: "React.js", iconKey: "atom" },
      { name: "Tailwind CSS", iconKey: "wind" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side frameworks, API design, and authentication flows",
    items: [
      { name: "Node.js", iconKey: "hexagon" },
      { name: "Express.js", iconKey: "route" },
      { name: "Spring Boot", iconKey: "zap" },
      { name: "REST APIs", iconKey: "webhook" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational schema design and document data modeling",
    items: [
      { name: "MySQL", iconKey: "database" },
      { name: "PostgreSQL", iconKey: "server" },
      { name: "MongoDB", iconKey: "leaf" },
    ],
  },
  {
    id: "ml-ds",
    title: "Machine Learning & Data Science",
    description: "Computer vision detection, tabular modeling, and scientific Python",
    items: [
      { name: "Pandas", iconKey: "table" },
      { name: "NumPy", iconKey: "sigma" },
      { name: "Scikit-learn", iconKey: "brain" },
      { name: "Matplotlib", iconKey: "chart" },
      { name: "OpenCV", iconKey: "eye" },
      { name: "YOLOv8", iconKey: "scan" },
      { name: "LightGBM", iconKey: "git-fork" },
      { name: "Streamlit", iconKey: "sparkles" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, containerization, cloud exposure, and IDEs",
    items: [
      { name: "Git", iconKey: "git-branch" },
      { name: "GitHub", iconKey: "github" },
      { name: "Docker", iconKey: "box" },
      { name: "AWS", iconKey: "cloud" },
      { name: "VS Code", iconKey: "code-2" },
      { name: "IntelliJ IDEA", iconKey: "wrench" },
    ],
  },
  {
    id: "fundamentals",
    title: "Computer Science Fundamentals",
    description: "Core theoretical foundations practiced in coursework and contests",
    items: [
      { name: "Data Structures and Algorithms", iconKey: "binary" },
      { name: "Object-Oriented Programming", iconKey: "blocks" },
      { name: "DBMS", iconKey: "hard-drive" },
      { name: "Operating Systems", iconKey: "layers" },
      { name: "Computer Networks", iconKey: "network" },
    ],
  },
];
