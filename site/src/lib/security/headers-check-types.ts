import type { HeaderScore } from "./header-score.js";

/** Contrato de resposta de POST /api/tools/headers-check (compartilhado entre API e interface). */
export type HeadersCheckSuccess = HeaderScore & {
  ok: true;
  requestedUrl: string;
  finalUrl: string;
  status: number;
  redirects: string[];
  checkedAt: string;
};

export type HeadersCheckFailure = { ok: false; error: string };

export type HeadersCheckResponse = HeadersCheckSuccess | HeadersCheckFailure;
