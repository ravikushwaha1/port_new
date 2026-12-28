import type { CertificateItem } from "@/types/portfolio";

/**
 * Verified Certificates & Credentials
 * ---------------------------------------------------------------------------
 * Centralized data store for all certificates, internships, competitions,
 * and hackathons.
 *
 * How to add a new certificate later:
 * 1. Place the certificate image (PNG/JPG/WebP) inside `public/certificates/`.
 * 2. Append an object below with:
 *    - `id`: unique kebab-case slug
 *    - `title`: exact certificate title
 *    - `issuer`: issuing organization
 *    - `category`: "Certification" | "Internship" | "Hackathon" | "Competition"
 *    - `issueDate` (optional): verified date/month/year from the document
 *    - `detail` (optional): score, placement, or exam code from the document
 *    - `credentialId` (optional): credential ID printed on the certificate
 *    - `imageUrl` (optional): "/certificates/your-file.png" for gallery thumbnail cards
 *    - `documentUrl` (optional): direct Google Drive file share URL
 *      ("https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing", shared Anyone with link - Viewer)
 *    - `documentType` (optional): "pdf" (opens Drive preview in new tab) | "image" (opens modal preview + Drive link)
 *    - `verifyUrl` (optional): genuine verification URL if available
 */
export const certificates: CertificateItem[] = [
  {
    id: "createathon-2024",
    title: "Createathon 2024 — Web Hackathon (Runner-Up)",
    issuer: "Department of CSE, Sri Eshwar College of Engineering",
    issueDate: "December 27, 2024",
    category: "Hackathon",
    detail: "Class-level Runner-Up · Team NexGen",
    imageUrl: "/certificates/createathon-2024.jpg",
  },
  {
    id: "freshathon-2025",
    title: "Freshathon 2025 — Project Expo 3.0 (Third Place)",
    issuer: "Sri Eshwar College of Engineering, Coimbatore",
    issueDate: "May 10, 2025",
    category: "Hackathon",
    detail: "Third Place · Project Expo 3.0",
    imageUrl: "/certificates/freshathon-2025.png",
  },
  {
    id: "guvi-dsa-java",
    title: "DSA using Java",
    issuer: "GUVI | HCL",
    issueDate: "September 24, 2025",
    category: "Certification",
    credentialId: "Qs5q6y7Mv7p61W9082",
    imageUrl: "/certificates/guvi-dsa-java.png",
    verifyUrl: "https://www.guvi.in/certificate?id=Qs5q6y7Mv7p61W9082",
  },
  {
    id: "udemy-dsa-cpp",
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy (Instructor: Abdul Bari)",
    issueDate: "May 5, 2025",
    category: "Certification",
    credentialId: "UC-43ed4110-c82d-47e0-acba-733c7ac4c020",
    detail: "58.5 total hours",
    imageUrl: "/certificates/udemy-dsa-c-cpp.png",
    verifyUrl: "https://ude.my/UC-43ed4110-c82d-47e0-acba-733c7ac4c020",
  },
  {
    id: "codechef-dbms",
    title: "Top DBMS Interview Questions — Pro Certificate",
    issuer: "CodeChef",
    issueDate: "September 29, 2025",
    category: "Certification",
    credentialId: "2f0412d",
    detail: "Username: ravikushwaha12",
    imageUrl: "/certificates/codechef-dbms.png",
    verifyUrl: "https://www.codechef.com/certificates/verify",
  },
  {
    id: "iit-bombay-c",
    title: "Certificate for the Completion of C Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    issueDate: "December 20, 2024",
    category: "Certification",
    credentialId: "4091024XQ5",
    detail: "Score: 100.00% · Credits: 2",
    imageUrl: "/certificates/iit-bombay-c-training.png",
  },
  {
    id: "iit-bombay-cpp",
    title: "Certificate for the Completion of C++ Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    issueDate: "December 20, 2024",
    category: "Certification",
    credentialId: "409102435X",
    detail: "Score: 65.00% · Credits: 2",
    imageUrl: "/certificates/iit-bombay-cpp-training.png",
  },
  {
    id: "hackspora-2k25",
    title: "HackSpora 2k25 — National Level 24 Hours Hackathon",
    issuer: "Karpagam Academy of Higher Education (AiQUBiT)",
    issueDate: "September 12–13, 2025",
    category: "Hackathon",
    detail: "Certificate of Participation",
    imageUrl: "/certificates/hackspora-2k25.png",
  },
  {
    id: "tamil-ctf-cybersecurity",
    title: "Cyber Security Workshop & CTF Competition",
    issuer: "Tamil CTF · Sri Eshwar College of Engineering",
    issueDate: "November 22–23, 2024",
    category: "Competition",
    detail: "Certificate of Participation",
    imageUrl: "/certificates/tamil-ctf-cybersecurity.png",
  },

  // Credential Records backed by verified Google Drive certificate documents
  {
    id: "aws-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "October 17, 2026",
    credentialId: "61226118a8664baaa6ea19b9505e49c3",
    detail: "Exam Code: CLF-C02 · Valid through October 2029",
    category: "Certification",
    documentUrl:
      "https://drive.google.com/file/d/1z4elFyC2iwFSq1UUSXuuNT9iJnNdJuW4/view?usp=sharing",
    documentType: "pdf",
    verifyUrl:
      "https://cp.certmetrics.com/amazon/en/public/verify/credential/61226118a8664baaa6ea19b9505e49c3",
  },
  {
    id: "azure-networking-services",
    title: "Microsoft Azure Networking Services",
    issuer: "Microsoft",
    issueDate: "July 13, 2026",
    detail: "Describe Azure networking services",
    category: "Certification",
    documentUrl:
      "https://drive.google.com/file/d/1brTwfcLfd07cJKfRw8BWMNtrF_9qyd0i/view?usp=sharing",
    documentType: "pdf",
  },
  {
    id: "guvi-data-engineering",
    title: "Introduction to Data Engineering and Big Data",
    issuer: "GUVI | HCL",
    issueDate: "June 28, 2026",
    credentialId: "1KBP28563b2a14wd67",
    category: "Certification",
    documentUrl:
      "https://drive.google.com/file/d/1Q54qvqXCvrmsc-IGev3F9Np9h4_jRGB0/view?usp=sharing",
    documentType: "image",
    verifyUrl: "https://www.guvi.in/certificate?id=1KBP28563b2a14wd67",
  },
  {
    id: "campus-aacharya-internship",
    title: "Campus Aacharya MERN Stack Internship",
    issuer: "Campus Aacharya",
    issueDate: "December 2025",
    detail: "Blood Bank Management System · Dec 1–19, 2025",
    category: "Internship",
    documentUrl:
      "https://drive.google.com/file/d/1Xo1xIXP5zm-gl1HDjKK9L9bdwMAKGdlV/view?usp=sharing",
    documentType: "image",
  },
  {
    id: "guidewire-devtrails-2026",
    title: "Guidewire DevTrails 2026",
    issuer: "Guidewire",
    issueDate: "2026",
    detail: "DEVTrails University Hackathon (in partnership with EY & NIA)",
    category: "Competition",
    documentUrl:
      "https://drive.google.com/file/d/15EAMeRp9bjeogVe-1Uqu9_J4VFcG7jel/view?usp=sharing",
    documentType: "image",
  },
  {
    id: "ksp-datathon-2026",
    title: "Karnataka State Police Datathon 2026",
    issuer: "Karnataka State Police",
    issueDate: "11/12/2026",
    credentialId: "2026H2S05DTH-P01755",
    detail: "Certificate of Participation",
    category: "Hackathon",
    documentUrl:
      "https://drive.google.com/file/d/1wuuahGNp-wc1wxiV8-n7WriRINmykuDs/view?usp=sharing",
    documentType: "pdf",
  },
];
