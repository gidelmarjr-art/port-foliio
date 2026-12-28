import Hero from "../../components/sections/Hero/Hero";
import About from "../../components/sections/About/About";
import Skills from "../../components/sections/Skills/Skills";
import Projects from "../../components/sections/Projects/Projects";
import Contact from "../../components/sections/Contact/Contact";
import { useLang } from "../../context/LangContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function Home() {
  const { t } = useLang();
  useDocumentTitle(t("meta.title"));

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
