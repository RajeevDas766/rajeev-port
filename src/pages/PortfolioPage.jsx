import HeroSection from '../components/HeroSection';
import InlineAiAssistant from '../components/InlineAiAssistant';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import BackgroundSection from '../components/BackgroundSection';
import ContactSection from '../components/ContactSection';

export default function PortfolioPage({ portfolio, onOpenAi }) {
  return (
    <main
      id="main-content"
      className="flex-1 max-w-[1240px] w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl flex flex-col gap-section"
    >
      <HeroSection
        profile={portfolio.profile}
        projectCount={portfolio.projects.length}
        onOpenAi={onOpenAi}
      />
      <InlineAiAssistant />
      <SkillsSection
        skillGroups={portfolio.skillGroups}
        stackBreakdown={portfolio.stackBreakdown}
      />
      <ProjectsSection projects={portfolio.projects} />
      <BackgroundSection
        experienceAndCerts={portfolio.experienceAndCerts}
        educationDegrees={portfolio.educationDegrees}
        educationSchools={portfolio.educationSchools}
      />
      <ContactSection profile={portfolio.profile} />
    </main>
  );
}
