import { portfolioConfig } from "@/config/portfolio";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { CompetitionsSection } from "@/components/sections/CompetitionsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSolvingSection } from "@/components/sections/ProblemSolvingSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioConfig.name,
    jobTitle: portfolioConfig.title,
    email: `mailto:${portfolioConfig.email}`,
    url: portfolioConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressCountry: "IN",
    },
    sameAs: portfolioConfig.social
      .filter((item) => item.href.startsWith("http"))
      .map((item) => item.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main
        id="main-content"
        className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]"
      >
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificatesSection />
        <EducationSection />
        <CompetitionsSection />
        <ProblemSolvingSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
