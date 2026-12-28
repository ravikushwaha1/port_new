import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "underwater-mine-detection",
    title: "Underwater Mine Detection",
    category: "AI & Computer Vision",
    featured: true,
    context: "Computer Vision & Streamlit App",
    description:
      "AI-powered object detection system built with YOLOv8 and OpenCV to detect and classify underwater objects—distinguishing harmless marine life from hazardous underwater mines with visual detection overlays inside an interactive Streamlit interface.",
    techStack: ["Python", "YOLOv8", "OpenCV", "NumPy", "Streamlit", "Matplotlib"],
    imageUrl: "/images/projects/underwater-mine.png",
    imageAlt: "Underwater remotely operated vehicle inspecting submerged structures for mine detection",
    githubUrl: "https://github.com/ravikushwaha1/Under_WaterMine-Detection",
  },
  {
    id: "blood-bank-management-system",
    title: "Blood Bank Management System",
    category: "Full-Stack",
    featured: true,
    context: "Campus Aacharya Internship",
    description:
      "Comprehensive MERN stack web platform connecting blood donors with recipients. Features real-time blood inventory management, donor matching, emergency blood request workflows, role-based admin dashboard, and JWT-secured REST APIs.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "REST APIs",
    ],
    imageUrl: "/images/projects/blood-bank.png",
    imageAlt: "LifeBlood Blood Bank Management System landing page with donor and hospital request actions",
    // Note: Original repository URL in portflio- (Blood_Bank_fronted-part_D) returned 404; add public repo URL here when available.
    liveUrl:
      "https://blood-bank-fronted-part-oks9b53s0-ravikushwaha1s-projects.vercel.app/",
  },
  {
    id: "stock-watchlist-system",
    title: "Stock Watchlist System",
    category: "Backend & Database",
    context: "Java Spring Boot Application",
    description:
      "Web application built with Java Spring Boot and MySQL enabling users to track and manage stocks in a personalized watchlist with target price tracking, user management, and persistent watchlist storage.",
    techStack: ["Java", "Spring Boot", "MySQL", "HTML", "CSS"],
    imageUrl: "/images/projects/stock-watchlist.png",
    imageAlt: "StockWatch Manager dashboard displaying stock management, user management, and watchlist modules",
    githubUrl: "https://github.com/ravikushwaha1/java_watchlist_project",
  },
  {
    id: "health-guardian",
    title: "Health Guardian",
    category: "Web Platform",
    context: "Freshathon Hackathon Project",
    description:
      "Digital healthcare platform helping users locate nearby hospitals and blood banks in real time, supported by emergency SOS navigation, symptom/AI assistance modules, and remote doctor video consultation workflows.",
    techStack: ["HTML", "CSS", "JavaScript"],
    imageUrl: "/images/projects/health-guardian.png",
    imageAlt: "HealthGuardian emergency healthcare web interface with SOS and hospital finder navigation",
    githubUrl: "https://github.com/BibekDahal01/Freshathon",
    liveUrl: "https://healthguardian-jet.vercel.app/",
  },
  {
    id: "online-food-ordering-system",
    title: "Online Food Ordering System (Hamro Food)",
    category: "Web Platform",
    context: "Restaurant & Ordering Web App",
    description:
      "Digital food ordering and restaurant platform streamlining customer ordering with menu browsing, cart management, checkout with order tracking, secure login, and restaurant inventory controls.",
    techStack: ["HTML", "CSS", "JavaScript"],
    imageUrl: "/images/projects/hamro-food.png",
    imageAlt: "Hamro Food online food ordering hero interface with menu and order navigation",
    githubUrl: "https://github.com/BibekDahal07/hamrofod",
    liveUrl: "https://rupeshsah86.github.io/Hamro_Food/",
  },
  {
    id: "medicine-tracking-system",
    title: "Medicine Tracking & Expiry Management System",
    category: "Backend & Database",
    context: "Python & Django Web App",
    description:
      "Python and Django web application for managing medicine inventory and tracking expiry dates with role-based access, Django authentication, automated expiry alerts, and an administrative dashboard.",
    techStack: ["Python", "Django", "SQLite", "HTML", "CSS", "Bootstrap"],
    imageUrl: "/images/projects/medicine-tracker.png",
    imageAlt: "MedTracker medicine inventory dashboard showing expired, expiring soon, and batch tracking table",
    githubUrl: "https://github.com/ravikushwaha1/python-medicine-track-project",
  },
];
