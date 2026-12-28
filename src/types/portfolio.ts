export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "certificates"
  | "education"
  | "achievements"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SocialLink {
  id: "github" | "linkedin" | "leetcode" | "email";
  label: string;
  handle: string;
  href: string;
}

export interface PortfolioConfig {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  location: string;
  email: string;
  /**
   * Optional hero portrait image URL.
   * Keep "" to display the built-in monogram placeholder.
   * Set to a valid image path under public/ (e.g. "/images/profile.jpg") or HTTPS URL
   * to automatically render your portrait without changing any layout code.
   */
  profileImageUrl: string;
  profileImageAlt: string;
  /**
   * Centralized Google Drive PDF file link for View Resume (must be a direct file URL
   * such as https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing, NOT a folder URL).
   */
  resumeUrl: string;
  siteUrl: string;
  seoTitle: string;
  seoDescription: string;
  availabilityBadge: string;
  heroSummary: string;
  technicalInterests: string[];
  aboutHeadline: string;
  aboutParagraphs: string[];
  social: SocialLink[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Computer Vision" | "Full-Stack" | "Backend & Database" | "Web Platform";
  featured?: boolean;
  context?: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  dateRange: string;
  location: string;
  projectTitle: string;
  technologies: string[];
  contributions: string[];
}

export type CertificateCategory =
  | "Certification"
  | "Internship"
  | "Hackathon"
  | "Competition";

export type CertificateDocumentType = "pdf" | "image";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  category: CertificateCategory;
  credentialId?: string;
  detail?: string;
  /** Local image path under public/certificates/ for visual gallery thumbnails */
  imageUrl?: string;
  /** External certificate file preview URL (e.g. Google Drive /file/d/<ID>/view?usp=sharing) */
  documentUrl?: string;
  /** Document type for documentUrl ("pdf" opens viewer in new tab; "image" supports modal preview) */
  documentType?: CertificateDocumentType;
  /** Genuine external verification link printed or provided by the issuer */
  verifyUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  gradeLabel: string;
  gradeValue: string;
  notes?: string;
}

export interface AchievementItem {
  id: string;
  year: number;
  title: string;
  organizer: string;
  date: string;
  outcome: string;
  description: string;
  repoUrl?: string;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  handle?: string;
  solvedCount: string;
  note: string;
  url?: string;
}
