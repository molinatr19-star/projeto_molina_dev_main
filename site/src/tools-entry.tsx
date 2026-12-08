import { createRoot } from "react-dom/client";
import { FerramentasPage } from "./pages/FerramentasPage";

/**
 * Entrada de cliente só da página /ferramentas: as ferramentas são interativas.
 * A página inicial continua sem JavaScript em produção, como definido na Fase 1.
 */
const root = document.getElementById("root");

if (!root) {
  throw new Error("O ponto de montagem da página não foi encontrado.");
}

createRoot(root).render(<FerramentasPage />);
