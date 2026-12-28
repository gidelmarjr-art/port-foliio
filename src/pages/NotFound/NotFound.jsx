import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import "./NotFound.css";

export default function NotFound() {
  const { t } = useLang();
  useDocumentTitle(`${t("notFound.title")} — Gidelmar Júnior`);

  return (
    <div className="container not-found">
      <h1 className="sheet__title">{t("notFound.title")}</h1>
      <p>{t("notFound.text")}</p>
      <Link to="/projetos" className="btn btn-primary">
        {t("projects.seeAll")}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
