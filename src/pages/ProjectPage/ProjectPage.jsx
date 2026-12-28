import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { findProject, projectPath, projects, projectSlug } from "../../data/projects";
import { projectDetails } from "../../data/projectDetails";
import NotFound from "../NotFound/NotFound";
import "./ProjectPage.css";

const photoFiles = import.meta.glob("../../assets/projects/*/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

function photosOf(slug, captions = [], lang) {
  return captions
    .map((caption, index) => ({
      src: photoFiles[`../../assets/projects/${slug}/${index + 1}.webp`],
      caption: caption[lang === "pt" ? 0 : 1],
    }))
    .filter((photo) => photo.src);
}

function Photo({ photo, name, eager = false }) {
  return (
    <figure className="project__photo">
      <img
        src={photo.src}
        alt={`${name}: ${photo.caption}`}
        width="1440"
        height="900"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

function ProjectContent({ project }) {
  const { lang, t } = useLang();
  const slug = projectSlug(project);
  const details = projectDetails[slug];
  const text = details?.[lang];
  const [firstPhoto, ...photos] = photosOf(slug, details?.captions, lang);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  useDocumentTitle(`${project.name} — Gidelmar Júnior`);

  return (
    <article className="project">
      <div className="container">
        <Link to="/projetos" className="btn btn-secondary page-back">
          <ArrowLeft size={16} />
          {t("projects.backLibrary")}
        </Link>

        <header className="project__head">
          <h1>{project.name}</h1>
          <p className="project__lead">{project.description[lang]}</p>

          {(project.site || project.repo) && (
            <div className="project__actions">
              {project.site && (
                <a className="btn btn-primary" href={project.site} target="_blank" rel="noreferrer">
                  {t("projects.siteLabel")}
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.repo && (
                <a className="btn btn-secondary" href={project.repo} target="_blank" rel="noreferrer">
                  {t("projects.repoLabel")}
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </header>

        {firstPhoto ? (
          <Photo photo={firstPhoto} name={project.name} eager />
        ) : (
          <img className="project__cover" src={project.image} alt={project.name} />
        )}

        <dl className="project__facts">
          {project.category && (
            <div>
              <dt>{t("projects.type")}</dt>
              <dd>{t(`projects.types.${project.category}`)}</dd>
            </div>
          )}
          {project.year && (
            <div>
              <dt>{t("projects.year")}</dt>
              <dd>{project.year}</dd>
            </div>
          )}
          <div>
            <dt>{t("projects.tech")}</dt>
            <dd className="project__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {text && (
          <>
            <section className="project__section">
              <h2>{t("projects.purpose")}</h2>
              <p className="project__purpose">{text.purpose}</p>
            </section>

            <section className="project__section">
              <h2>{t("projects.how")}</h2>
              <ul className="project__how">
                {text.how.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {photos.length > 0 && (
              <div className={`project__gallery ${photos.length % 2 ? "has-wide" : ""}`}>
                {photos.map((photo) => (
                  <Photo key={photo.src} photo={photo} name={project.name} />
                ))}
              </div>
            )}

            <section className="project__section">
              <h2>{t("projects.built")}</h2>
              <div>
                <p>{text.built}</p>
                <dl className="project__decisions">
                  {text.decisions.map(([title, body]) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </>
        )}
      </div>

      <Link to={projectPath(next)} className="project__next">
        <span className="container">
          <span className="project__next-label">{t("projects.next")}</span>
          <span className="project__next-name">
            {next.name}
            <ArrowRight aria-hidden="true" />
          </span>
        </span>
      </Link>
    </article>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  return project ? <ProjectContent project={project} /> : <NotFound />;
}
