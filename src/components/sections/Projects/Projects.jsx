import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../../../context/LangContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import ProjectCard from "../../ui/ProjectCard/ProjectCard";
import { projects } from "../../../data/projects";
import "./Projects.css";

// A prévia segue a ordem de projects.js, sem o próprio portfólio.
const preview = projects.filter((project) => project.id !== "portifolio").slice(0, 6);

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

  return (
    <section className="sheet projects" id="projetos">
      <div className="container">
        <span className="sheet__eyebrow">{t("projects.eyebrow")}</span>
        <h2 className="sheet__title">
          {t("projects.titleA")} <span>{t("projects.titleB")}</span>
        </h2>

        <ul className="project-grid">
          {preview.map((project) => (
            <PreviewItem key={project.id} project={project} />
          ))}
        </ul>

        <div className="projects__all">
          <Link to="/projetos" className="btn btn-primary">
            {t("projects.seeAll")} ({projects.length})
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
