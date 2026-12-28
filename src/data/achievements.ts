import type { AchievementItem, CodingProfileItem } from "@/types/portfolio";

export const achievements: AchievementItem[] = [
  {
    id: "icpc-programming-contest",
    year: 2026,
    title: "ICPC Programming Contest",
    organizer: "International Collegiate Programming Contest",
    date: "October 2026 · Competitive Programming",
    outcome: "Participant",
    description:
      "Competed in algorithmic problem solving under strict time and memory constraints covering graphs, dynamic programming, greedy optimization, and data structures.",
  },
  {
    id: "amazon-ml-hackathon-2026",
    year: 2026,
    title: "Amazon ML Hackathon 2026",
    organizer: "Amazon",
    date: "September 2026",
    outcome: "Participant",
    description:
      "Built an ML solution for Business Entity Resolution across noisy multi-source datasets using candidate generation, feature engineering, and LightGBM.",
    repoUrl: "https://github.com/ravikushwaha1/Amazom_ML_Hackathon",
  },
  {
    id: "hackspora-2k25",
    year: 2025,
    title: "HackSpora 2k25 — National-Level 24-Hour Hackathon",
    organizer: "Karpagam Academy of Higher Education",
    date: "September 2025",
    outcome: "Participant",
    description:
      "Collaborated in a 24-hour national hackathon organized by the Department of Artificial Intelligence and Data Science.",
  },
  {
    id: "freshathon-2025",
    year: 2025,
    title: "Third Place — Freshathon 2025 (Project Expo 3.0)",
    organizer: "Sri Eshwar College of Engineering, Coimbatore",
    date: "May 2025",
    outcome: "3rd Place",
    description:
      "Awarded Third Place in Project Expo 3.0 for building and demonstrating an end-to-end technical project prototype evaluated on implementation and real-world utility.",
  },
  {
    id: "createathon-2024",
    year: 2024,
    title: "Class-Level Runner-Up — Createathon 2024",
    organizer: "Department of CSE, Sri Eshwar College of Engineering",
    date: "December 2024",
    outcome: "Runner-Up",
    description:
      "Secured Runner-Up standing with Team NexGen in the Createathon 2024 web hackathon focused on rapid ideation, teamwork, and practical web engineering.",
  },
];

export const codingProfiles: CodingProfileItem[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "@ravikumar13308",
    solvedCount: "338+",
    note: "Resume-reported milestone · Algorithms & Data Structures",
    url: "https://leetcode.com/u/ravikumar13308/",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "@ravikushwaha12",
    solvedCount: "350+",
    note: "Resume-reported milestone · Rated contests & practice",
    url: "https://www.codechef.com/users/ravikushwaha12",
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    solvedCount: "60+",
    note: "Resume-reported milestone · Competitive programming",
    url: "https://codeforces.com/profile/Ravikushwaha",
  },
  {
    id: "skillrack",
    platform: "SkillRack",
    solvedCount: "1300+",
    note: "Resume-reported milestone · Daily coding challenges",
    url: "https://www.skillrack.com/faces/resume.xhtml?id=515041&key=f3bfa6360da677dc2d389528b23c8161cc3b98bd",
  },
];
