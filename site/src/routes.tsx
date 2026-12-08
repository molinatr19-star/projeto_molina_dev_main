import type { ReactElement } from "react";
import { App } from "./App";
import { FerramentasPage } from "./pages/FerramentasPage";

export type RouteDefinition = {
  path: string;
  /** Arquivo gerado pelo prerender, relativo a dist/. */
  outputFile: string;
  title: string;
  description: string;
  /** Entrada de cliente (chave do manifesto do Vite); sem ela a página é só HTML estático. */
  clientEntry?: string;
  render: () => ReactElement;
};

export const routes: RouteDefinition[] = [
  {
    path: "/",
    outputFile: "index.html",
    title: "Molina | Dados, desenvolvimento e soluções com IA",
    description:
      "Conheça o trabalho de Molina em análise de dados, desenvolvimento web, automação e arquitetura de soluções com IA. Explore projetos e converse sobre uma proposta.",
    render: () => <App />,
  },
  {
    path: "/ferramentas",
    outputFile: "ferramentas/index.html",
    clientEntry: "src/tools-entry.tsx",
    title: "Ferramentas e laboratórios de segurança | Molina",
    description:
      "Inspetor de cabeçalhos HTTP com nota de A a F e simulador de triagem de incidentes de engenharia social e forense.",
    render: () => <FerramentasPage />,
  },
];

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function findRoute(pathname: string): RouteDefinition {
  const path = normalizePath(pathname);
  return routes.find((route) => route.path === path) ?? routes[0]!;
}
