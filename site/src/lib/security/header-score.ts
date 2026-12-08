/**
 * Pontuação de cabeçalhos de segurança HTTP (0 a 100) e nota de A a F.
 * Pesos: CSP 30, HSTS 25, X-Frame-Options 15, X-Content-Type-Options 15, Referrer-Policy 15.
 */

export type Grade = "A" | "B" | "C" | "D" | "E" | "F";
export type CheckStatus = "ok" | "fraco" | "ausente";

export type HeaderCheck = {
  header: string;
  status: CheckStatus;
  points: number;
  max: number;
  value: string | null;
  finding: string;
  recommendation: string | null;
};

export type HeaderScore = { score: number; grade: Grade; checks: HeaderCheck[] };

export type HeaderSource = { get(name: string): string | null } | Record<string, string | undefined>;

const ONE_YEAR = 31_536_000;
const STRICT_REFERRER = new Set(["no-referrer", "same-origin", "strict-origin", "strict-origin-when-cross-origin"]);
const PARTIAL_REFERRER = new Set(["origin", "origin-when-cross-origin"]);

function reader(source: HeaderSource): (name: string) => string | null {
  if (typeof (source as { get?: unknown }).get === "function") {
    const headers = source as { get(name: string): string | null };
    return (name) => headers.get(name);
  }
  const lower = new Map<string, string>();
  for (const [key, value] of Object.entries(source as Record<string, string | undefined>)) {
    if (value !== undefined) lower.set(key.toLowerCase(), value);
  }
  return (name) => lower.get(name.toLowerCase()) ?? null;
}

export function gradeFromScore(score: number): Grade {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  if (score >= 45) return "D";
  if (score >= 30) return "E";
  return "F";
}

/** Diretivas da CSP; várias políticas (separadas por vírgula) são lidas juntas. */
export function parseCsp(value: string): Map<string, string[]> {
  const directives = new Map<string, string[]>();
  for (const policy of value.split(",")) {
    for (const raw of policy.split(";")) {
      const [name, ...sources] = raw.trim().split(/\s+/);
      if (!name) continue;
      const key = name.toLowerCase();
      if (!directives.has(key)) directives.set(key, sources.map((s) => s.toLowerCase()));
    }
  }
  return directives;
}

function checkCsp(value: string | null): HeaderCheck {
  const base = { header: "Content-Security-Policy", max: 30, value };
  if (!value) {
    return {
      ...base,
      status: "ausente",
      points: 0,
      finding: "Sem política de conteúdo: XSS e injeção de scripts não têm barreira no navegador.",
      recommendation:
        "Comece com: Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'. Use nonce ou hash em vez de 'unsafe-inline'.",
    };
  }
  const csp = parseCsp(value);
  const scripts = csp.get("script-src") ?? csp.get("default-src");
  const weaknesses: string[] = [];
  if (!scripts) weaknesses.push("sem script-src nem default-src");
  else {
    const hasNonceOrHash = scripts.some((s) => /^'(nonce|sha256|sha384|sha512)-/.test(s));
    if (scripts.includes("'unsafe-inline'") && !hasNonceOrHash) weaknesses.push("'unsafe-inline' em scripts");
    if (scripts.includes("'unsafe-eval'")) weaknesses.push("'unsafe-eval' em scripts");
    if (scripts.some((s) => s === "*" || s === "http:" || s === "https:" || s === "data:")) {
      weaknesses.push("fonte de script curinga (*, http:, https: ou data:)");
    }
  }
  if (weaknesses.length > 0) {
    return {
      ...base,
      status: "fraco",
      points: 15,
      finding: `Política presente, mas permissiva: ${weaknesses.join("; ")}.`,
      recommendation: "Remova 'unsafe-inline', 'unsafe-eval' e curingas de script-src; libere scripts por nonce ou hash.",
    };
  }
  return { ...base, status: "ok", points: 30, finding: "Política restringe a origem dos scripts.", recommendation: null };
}

function checkHsts(value: string | null, isHttps: boolean): HeaderCheck {
  const base = { header: "Strict-Transport-Security", max: 25, value };
  if (!isHttps) {
    return {
      ...base,
      status: "ausente",
      points: 0,
      finding: "A página final é servida em HTTP; HSTS só vale em HTTPS.",
      recommendation: "Sirva o site em HTTPS, redirecione HTTP para HTTPS e envie Strict-Transport-Security: max-age=31536000; includeSubDomains.",
    };
  }
  const maxAge = value ? Number(/max-age\s*=\s*"?(\d+)"?/i.exec(value)?.[1] ?? NaN) : NaN;
  if (!value || !Number.isFinite(maxAge) || maxAge <= 0) {
    return {
      ...base,
      status: "ausente",
      points: 0,
      finding: "Sem HSTS válido: o primeiro acesso pode ser rebaixado para HTTP.",
      recommendation: "Envie Strict-Transport-Security: max-age=31536000; includeSubDomains.",
    };
  }
  if (maxAge < ONE_YEAR) {
    return {
      ...base,
      status: "fraco",
      points: 12,
      finding: `HSTS com max-age curto (${maxAge} s).`,
      recommendation: "Aumente para max-age=31536000 (1 ano) e inclua includeSubDomains.",
    };
  }
  return { ...base, status: "ok", points: 25, finding: "HSTS com validade de pelo menos 1 ano.", recommendation: null };
}

function checkFrameOptions(value: string | null, cspValue: string | null): HeaderCheck {
  const base = { header: "X-Frame-Options", max: 15, value };
  const normalized = value?.trim().toUpperCase();
  if (normalized === "DENY" || normalized === "SAMEORIGIN") {
    return { ...base, status: "ok", points: 15, finding: "Página protegida contra clickjacking.", recommendation: null };
  }
  if (cspValue && parseCsp(cspValue).has("frame-ancestors")) {
    return {
      ...base,
      status: "ok",
      points: 15,
      finding: "Proteção contra clickjacking feita pela diretiva CSP frame-ancestors.",
      recommendation: null,
    };
  }
  return {
    ...base,
    status: value ? "fraco" : "ausente",
    points: 0,
    finding: value ? `Valor sem efeito nos navegadores atuais: ${value}.` : "Página pode ser embutida em iframe de terceiros (clickjacking).",
    recommendation: "Envie X-Frame-Options: DENY (ou SAMEORIGIN) e, na CSP, frame-ancestors 'none'.",
  };
}

function checkContentTypeOptions(value: string | null): HeaderCheck {
  const base = { header: "X-Content-Type-Options", max: 15, value };
  if (value?.trim().toLowerCase() === "nosniff") {
    return { ...base, status: "ok", points: 15, finding: "MIME sniffing desativado.", recommendation: null };
  }
  return {
    ...base,
    status: value ? "fraco" : "ausente",
    points: 0,
    finding: "O navegador pode reinterpretar o tipo do conteúdo (MIME sniffing).",
    recommendation: "Envie X-Content-Type-Options: nosniff.",
  };
}

function checkReferrerPolicy(value: string | null): HeaderCheck {
  const base = { header: "Referrer-Policy", max: 15, value };
  // Com várias políticas, o navegador usa a última que reconhece.
  const policy = value?.split(",").map((p) => p.trim().toLowerCase()).filter(Boolean).at(-1);
  if (policy && STRICT_REFERRER.has(policy)) {
    return { ...base, status: "ok", points: 15, finding: "URLs completas não vazam para outros sites.", recommendation: null };
  }
  if (policy && PARTIAL_REFERRER.has(policy)) {
    return {
      ...base,
      status: "fraco",
      points: 8,
      finding: `Política "${policy}" envia a origem mesmo de HTTPS para HTTP.`,
      recommendation: "Use Referrer-Policy: strict-origin-when-cross-origin.",
    };
  }
  return {
    ...base,
    status: value ? "fraco" : "ausente",
    points: 0,
    finding: value
      ? `Política "${policy ?? value}" pode vazar caminho e parâmetros da URL.`
      : "Sem política explícita: o comportamento depende do navegador.",
    recommendation: "Envie Referrer-Policy: strict-origin-when-cross-origin.",
  };
}

export function scoreSecurityHeaders(source: HeaderSource, options: { isHttps: boolean }): HeaderScore {
  const get = reader(source);
  const csp = get("content-security-policy");
  const checks = [
    checkHsts(get("strict-transport-security"), options.isHttps),
    checkCsp(csp),
    checkFrameOptions(get("x-frame-options"), csp),
    checkContentTypeOptions(get("x-content-type-options")),
    checkReferrerPolicy(get("referrer-policy")),
  ];
  const score = checks.reduce((total, check) => total + check.points, 0);
  return { score, grade: gradeFromScore(score), checks };
}
