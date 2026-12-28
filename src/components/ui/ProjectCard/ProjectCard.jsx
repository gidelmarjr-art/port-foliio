import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../../../context/LangContext";
import { projectPath } from "../../../data/projects";
import "./ProjectCard.css";

export default function ProjectCard({ project, eager = false }) {
  const { lang } = useLang();

  return (
    <Link to={projectPath(project)} className="project-card">
      <div className="project-card__media">
        <img src={project.image} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
        <span className="project-card__go" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="project-card__head">
        <h3>{project.name}</h3>
        {project.year && <span>{project.year}</span>}
      </div>
      <p className="project-card__desc">{project.description[lang]}</p>
    </Link>
  );
}
