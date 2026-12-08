import { createRoot } from "react-dom/client";
import { findRoute } from "./routes";

const root = document.getElementById("root");

if (!root) {
  throw new Error("O ponto de montagem da página não foi encontrado.");
}

createRoot(root).render(findRoute(window.location.pathname).render());
