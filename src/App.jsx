import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LangProvider } from "./context/LangContext";
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import GrainOverlay from "./components/layout/GrainOverlay/GrainOverlay";
import ScrollProgress from "./components/layout/ScrollProgress/ScrollProgress";
import ScrollManager from "./components/layout/ScrollManager/ScrollManager";
import Home from "./pages/Home/Home";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";
import NotFound from "./pages/NotFound/NotFound";

// Os textos detalhados só são baixados quando alguém abre um projeto.
const ProjectPage = lazy(() => import("./pages/ProjectPage/ProjectPage"));

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LangProvider>
          <ScrollManager />
          <GrainOverlay />
          <ScrollProgress />
          <Navbar />

          <main>
            <Suspense fallback={<div className="page-loading" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projetos" element={<ProjectsPage />} />
                <Route path="/projetos/:slug" element={<ProjectPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
