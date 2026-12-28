import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORAGE_KEY = "gj-scroll";

function readPositions() {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

/**
 * Cuida da rolagem ao trocar de página: link novo começa no topo (ou na
 * seção do #), e voltar/avançar retoma o ponto em que a pessoa estava.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(null);
  const lastPathname = useRef(null);

  if (positions.current === null) positions.current = readPositions();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const save = () => window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions.current));
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, []);

  useLayoutEffect(() => {
    const samePage = lastPathname.current === pathname;
    lastPathname.current = pathname;

    const saved = positions.current[key];
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));

    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else if (target) {
      target.scrollIntoView({ behavior: samePage ? "auto" : "instant" });
    } else if (!samePage) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const remember = () => {
      positions.current[key] = window.scrollY;
    };
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [pathname, hash, key, navigationType]);

  return null;
}
