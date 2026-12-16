import { useEffect, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useLang } from "../../../context/LangContext";
import { useTheme } from "../../../context/ThemeContext";
import MenuOverlay from "../MenuOverlay/MenuOverlay";
import "./Navbar.css";

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`navbar-wrap ${scrolled ? "is-scrolled" : ""} theme-${theme}`}>
        <div className="navbar container">
          <a href="#inicio" className="navbar__logo" aria-label="Gidelmar Júnior">
            G<span>.</span>JR
          </a>

          {/* Links de navegação para telas maiores (Desktop) */}
          <nav className="navbar__nav">
            <a href="#sobre" className="navbar__link">{t("nav.about")}</a>
            <a href="#projetos" className="navbar__link">{t("nav.projects")}</a>
            <a href="#habilidades" className="navbar__link">{t("nav.skills")}</a>
            <a href="#contato" className="navbar__link">{t("nav.contact")}</a>
          </nav>

          <div className="navbar__actions">
            <div className="lang-toggle" role="group" aria-label="Idioma">
              <button
                type="button"
                className={lang === "pt" ? "is-active" : ""}
                onClick={() => toggleLang("pt")}
              >
                PT
              </button>
              <span className="lang-toggle__divider">/</span>
              <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                onClick={() => toggleLang("en")}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            >
              {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Botão de menu visível apenas em telas menores */}
            <button
              type="button"
              className={`menu-btn ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={t(menuOpen ? "nav.closeMenu" : "nav.openMenu")}
            >
              <span className="menu-btn__icon">
                {menuOpen ? <X size={16} /> : <Menu size={16} />}
              </span>
              <span className="menu-btn__label">{t(menuOpen ? "nav.close" : "nav.menu")}</span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}