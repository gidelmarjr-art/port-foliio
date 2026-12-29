import { ArrowLeft } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";
import { categories, projects } from "../../data/projects";
import "./ProjectsPage.css";

const groups = categories.map((category) => ({
  category,
  items: projects.filter((project) => project.category === category),
}));

const filters = [{ category: "todos", items: projects }, ...groups];

export default function ProjectsPage() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  useDocumentTitle(`${t("projects.titleB")} — Gidelmar Júnior`);

  // O filtro fica no endereço, então o link pode ser compartilhado.
  const param = params.get("tipo");
  const active = categories.includes(param) ? param : "todos";
  const visible = active === "todos" ? groups : groups.filter((group) => group.category === active);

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

      <div className="library__filters" role="group" aria-label={t("projects.filterLabel")}>
        {filters.map(({ category, items }) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setParams(category === "todos" ? {} : { tipo: category }, { replace: true })}
          >
            <span className="library__filter-name">{t(`projects.filters.${category}`)}</span>
            <span className="library__filter-count">{items.length}</span>
          </button>
        ))}
      </div>

      {visible.map(({ category, items }, groupIndex) => (
        <section key={category} className="library__group" aria-labelledby={`grupo-${category}`}>
          <div className="library__group-head">
            <h2 id={`grupo-${category}`}>{t(`projects.filters.${category}`)}</h2>
            <p>{t(`projects.groups.${category}`)}</p>
          </div>
          <ul className="project-grid">
            {items.map((project, index) => (
              <li key={project.id}>
                <ProjectCard project={project} eager={groupIndex === 0 && index < 4} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
