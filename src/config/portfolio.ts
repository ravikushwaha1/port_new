import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update personal details, profile photograph URL, social links, and the
 * centralized Google Drive resume file URL in this single file.
 *
 * 1. Profile Photo:
 *    Set `profileImageUrl` to "/images/profile.jpg" (after placing the file in
 *    `public/images/profile.jpg`) or an external HTTPS image URL.
 *    When left as "", the hero section renders a structured monogram placeholder.
 *
 * 2. Google Drive Resume PDF:
 *    Set `resumeUrl` to your direct Google Drive PDF file share URL
 *    (format: https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing),
 *    with sharing set to "Anyone with the link - Viewer".
 *    Do NOT paste a Google Drive folder URL here.
 *    To update your resume later without editing code or redeploying, use
 *    "Manage versions" in Google Drive on the same PDF file so its File ID stays identical.
 */
export const portfolioConfig: PortfolioConfig = {
  name: "Ravi Kushwaha",
  firstName: "Ravi",
  lastName: "Kushwaha",
  initials: "RK",
  title: "Software Engineer",
  location: "Coimbatore, India",
  email: "ravikushwaha.2024cse@sece.ac.in",

  // Add your photograph path (e.g. "/images/profile.jpg") or external HTTPS URL here:
  profileImageUrl: "/images/profile.jpg",
  profileImageAlt: "Portrait of Ravi Kushwaha, Software Engineer",

  // Centralized direct Google Drive PDF file link (Anyone with the link - Viewer):
  resumeUrl:
    "https://drive.google.com/file/d/1iToKPVqquYtefV_Kk4BPZr-v9_JLHJjB/view?usp=sharing",

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://port-new-ravikushwaha1.vercel.app",
  seoTitle: "Ravi Kushwaha — Software Engineer",
  seoDescription:
    "Software Engineer and B.E. Computer Science undergraduate in Coimbatore building full-stack web applications, Java/Spring Boot backends, and applied computer vision systems.",
  availabilityBadge: "Open to SWE Internships",
  heroSummary:
    "Computer Science undergraduate building full-stack web applications with React and Node.js, backend services with Java and Spring Boot, and applied computer vision pipelines in Python.",
  technicalInterests: [
    "Full-Stack Web Engineering",
    "Java & Node.js Backends",
    "Applied Computer Vision & ML",
    "Data Structures & Algorithms",
  ],
  aboutHeadline:
    "Engineering practical software across full-stack web systems, backend APIs, and applied machine learning.",
  aboutParagraphs: [
    "I am Ravi Kushwaha, a B.E. Computer Science and Engineering undergraduate at Sri Eshwar College of Engineering, Coimbatore (2024–2028, CGPA 8.23/10). My engineering work spans MERN stack applications, Java Spring Boot backend services, Python and Django utilities, and computer vision models using YOLOv8 and OpenCV.",
    "During my December 2025 internship at Campus Aacharya, I built the Blood Bank Management System—connecting donors, blood banks, and emergency requests with JWT authentication and real-time inventory APIs. Alongside coursework and hackathons, I strengthen algorithmic problem-solving consistently across LeetCode, CodeChef, Codeforces, and SkillRack.",
  ],
  social: [
    {
      id: "github",
      label: "GitHub",
      handle: "@ravikushwaha1",
      href: "https://github.com/ravikushwaha1",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "ravi-kushwaha190",
      href: "https://www.linkedin.com/in/ravi-kushwaha190/",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "ravikumar13308",
      href: "https://leetcode.com/u/ravikumar13308/",
    },
    {
      id: "email",
      label: "Email",
      handle: "ravikushwaha.2024cse@sece.ac.in",
      href: "mailto:ravikushwaha.2024cse@sece.ac.in",
    },
  ],
};
