import { useState } from "react";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { SocialSidebar } from "./components/layout/SocialSidebar";
import { ScrollIndicator } from "./components/layout/ScrollIndicator";
import { HeroSection } from "./components/sections/HeroSection";
import { PortfolioSection } from "./components/sections/PortfolioSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ContactSection } from "./components/sections/ContactSection";
import { ProjectModal } from "./components/portfolio/ProjectModal";

import { projects } from "./data/projects";
import { useTheme } from "./hooks/useTheme";
import type { Project } from "./types/project";

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProjectClick = (project: Project) => {
    if (project.isModal) {
      setSelectedProject(project);
      setIsModalOpen(true);
    } else if (project.projectUrl) {
      window.open(project.projectUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const themeClasses = isDarkMode
    ? 'bg-[#0a0a0a] text-white'
    : 'bg-white text-gray-900';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        scrollToSection={scrollToSection}
      />

      <SocialSidebar isDarkMode={isDarkMode} />

      <ScrollIndicator isDarkMode={isDarkMode} />

      <HeroSection isDarkMode={isDarkMode} />

      <PortfolioSection
        isDarkMode={isDarkMode}
        projects={projects}
        onProjectClick={handleProjectClick}
      />

      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />

      <ExperienceSection isDarkMode={isDarkMode} />

      <ContactSection isDarkMode={isDarkMode} />

      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;
