import { renderToStaticMarkup } from "react-dom/server";
import { routes, type RouteDefinition } from "./routes";

export type PrerenderedPage = Pick<RouteDefinition, "path" | "outputFile" | "title" | "description" | "clientEntry"> & {
  html: string;
};

export function renderPages(): PrerenderedPage[] {
  return routes.map(({ render, ...meta }) => ({ ...meta, html: renderToStaticMarkup(render()) }));
}

/** Mantido por compatibilidade: HTML da página inicial. */
export function renderPage() {
  return renderPages()[0]!.html;
}
