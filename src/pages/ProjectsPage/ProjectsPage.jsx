import { ArrowLeft } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";
import { categories, projects } from "../../data/projects";
import "./ProjectsPage.css";

export default function ProjectsPage() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  useDocumentTitle(`${t("projects.titleB")} — Gidelmar Júnior`);

  // O filtro fica no endereço, então o link pode ser compartilhado.
  const param = params.get("tipo");
  const active = categories.includes(param) ? param : "todos";
  const visible = active === "todos" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="container library">
      <Link to="/" className="btn btn-secondary page-back">
        <ArrowLeft size={16} />
        {t("projects.backHome")}
      </Link>

      <header className="library__head">
        <h1 className="sheet__title">
          {t("projects.titleA")} <span>{t("projects.titleB")}</span>
        </h1>
        <p className="library__lead">{t("projects.libraryLead")}</p>
      </header>

      <div className="library__bar">
        <div className="library__filters" role="group" aria-label={t("projects.filterLabel")}>
          {["todos", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setParams(category === "todos" ? {} : { tipo: category }, { replace: true })}
            >
              {t(`projects.filters.${category}`)}
            </button>
          ))}
        </div>
        <span className="library__count" aria-live="polite">
          {String(visible.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="project-grid">
        {visible.map((project, index) => (
          <li key={project.id}>
            <ProjectCard project={project} eager={index < 4} />
          </li>
        ))}
      </ul>
    </div>
  );
}
