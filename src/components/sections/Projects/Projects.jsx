import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../../../context/LangContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import ProjectCard from "../../ui/ProjectCard/ProjectCard";
import { findProject, projects } from "../../../data/projects";
import "./Projects.css";

// Os dois projetos em destaque na home. Para trocar, basta mudar os ids.
const featured = ["RodoFisc", "FloopStore"].map(findProject);

function PreviewItem({ project }) {
  const ref = useScrollReveal();
  return (
    <li ref={ref} className="reveal">
      <ProjectCard project={project} />
    </li>
  );
}

export default function Projects() {
  const { t } = useLang();
  const allRef = useScrollReveal();

  return (
    <section className="sheet projects" id="projetos">
      <div className="container">
        <span className="sheet__eyebrow">{t("projects.eyebrow")}</span>
        <h2 className="sheet__title">
          {t("projects.titleA")} <span>{t("projects.titleB")}</span>
        </h2>

        <ul className="project-grid">
          {featured.map((project) => (
            <PreviewItem key={project.id} project={project} />
          ))}
        </ul>

        <div ref={allRef} className="projects__all reveal">
          <Link to="/projetos">
            <span className="projects__all-label">{t("projects.seeAll")}</span>
            <span className="projects__all-count">{projects.length}</span>
            <span className="projects__all-go" aria-hidden="true">
              <ArrowRight size={26} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
