import { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { ProjectDetail } from "@/components/project/ProjectDetail";

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || "");

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    localStorage.setItem("portfolio-theme", "light");
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const projectMatch = currentHash.match(/^#\/project\/([a-zA-Z0-9_-]+)/);
  const activeProjectId = projectMatch ? projectMatch[1] : null;
  const activeProject = activeProjectId
    ? PORTFOLIO_DATA.projects.find((item) => item.id === activeProjectId)
    : null;

  return (
    <div className="app-container">
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <Navbar
        name={PORTFOLIO_DATA.name}
        phone={PORTFOLIO_DATA.phone}
        links={PORTFOLIO_DATA.links}
      />

      <main className="wrapper">
        {activeProject ? (
          <ProjectDetail
            key={activeProject.id}
            project={activeProject}
            allProjects={PORTFOLIO_DATA.projects}
          />
        ) : (
          <>
            <Hero
              availability={PORTFOLIO_DATA.availability}
              bio={PORTFOLIO_DATA.bio}
              links={PORTFOLIO_DATA.links}
            />
            <Services services={PORTFOLIO_DATA.services} />
            <Projects projects={PORTFOLIO_DATA.projects} />
            <Skills skills={PORTFOLIO_DATA.skills} />
            <Process
              process={PORTFOLIO_DATA.process}
              experience={PORTFOLIO_DATA.experience}
            />
          </>
        )}

        <Contact
          name={PORTFOLIO_DATA.name}
          phone={PORTFOLIO_DATA.phone}
          links={PORTFOLIO_DATA.links}
          availability={PORTFOLIO_DATA.availability}
        />
      </main>

      <Footer
        name={PORTFOLIO_DATA.name}
        tagline={`${PORTFOLIO_DATA.role} • ${PORTFOLIO_DATA.tagline}`}
      />
    </div>
  );
}
