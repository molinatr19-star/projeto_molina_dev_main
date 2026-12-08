import { z } from "zod";
import { classifyIp, ipVersion } from "./ip.js";

/** Resolve um hostname em todos os seus endereços (A e AAAA). Injetado para permitir testes. */
export type HostResolver = (hostname: string) => Promise<string[]>;

export type UrlRejectionCode =
  | "url-invalida"
  | "protocolo-nao-permitido"
  | "credenciais-na-url"
  | "porta-nao-permitida"
  | "host-bloqueado"
  | "ip-bloqueado"
  | "dns-falhou";

export type UrlCheckResult =
  | { ok: true; url: URL; addresses: string[] }
  | { ok: false; code: UrlRejectionCode; message: string };

const MAX_URL_LENGTH = 2048;

const BLOCKED_HOST_SUFFIXES = [".localhost", ".local", ".internal", ".home.arpa", ".localdomain"];
const BLOCKED_HOSTS = new Set([
  "localhost",
  "metadata.google.internal",
  "metadata.goog",
  "instance-data",
  "instance-data.ec2.internal",
]);

/** Entrada da API: string com URL http(s), sem credenciais e na porta padrão. */
export const targetUrlSchema = z
  .string()
  .trim()
  .min(1, "Informe uma URL.")
  .max(MAX_URL_LENGTH, "URL longa demais.")
  .transform((value, ctx) => {
    try {
      return new URL(value);
    } catch {
      ctx.addIssue({ code: "custom", message: "URL inválida.", params: { code: "url-invalida" } });
      return z.NEVER;
    }
  })
  .superRefine((url, ctx) => {
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      ctx.addIssue({
        code: "custom",
        message: "Somente http: e https: são aceitos.",
        params: { code: "protocolo-nao-permitido" },
      });
    } else if (url.username || url.password) {
      ctx.addIssue({
        code: "custom",
        message: "A URL não pode conter usuário ou senha.",
        params: { code: "credenciais-na-url" },
      });
    } else if (url.port !== "") {
      // new URL() já remove :80 e :443; qualquer outra porta aqui é recusada (evita varredura de serviços).
      ctx.addIssue({
        code: "custom",
        message: "Use a porta padrão (80 ou 443).",
        params: { code: "porta-nao-permitida" },
      });
    }
  });

export const headersCheckRequestSchema = z.object({ url: z.string() }).strict();

/** Hostname sem colchetes de IPv6 e sem ponto final. */
export function normalizeHostname(url: URL): string {
  let host = url.hostname.toLowerCase();
  if (host.startsWith("[") && host.endsWith("]")) host = host.slice(1, -1);
  if (host.endsWith(".")) host = host.slice(0, -1);
  return host;
}

function isBlockedHostname(host: string): boolean {
  if (BLOCKED_HOSTS.has(host)) return true;
  if (BLOCKED_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) return true;
  // Nome de rótulo único (ex.: "intranet", "metadata") só faz sentido em rede interna.
  return !host.includes(".");
}

/** Checa um conjunto de endereços: basta um interno para recusar o destino inteiro. */
export function checkResolvedAddresses(addresses: readonly string[]): UrlCheckResult | null {
  for (const address of addresses) {
    const verdict = classifyIp(address);
    if (verdict.blocked) {
      return {
        ok: false,
        code: "ip-bloqueado",
        message: `Destino recusado: resolve para endereço ${verdict.reason} (${verdict.detail}).`,
      };
    }
  }
  return null;
}

/**
 * Valida a URL (Zod) e resolve o host no DNS. Recusa loopback, redes privadas,
 * link-local, metadados de nuvem e faixas reservadas.
 */
export async function validateTargetUrl(input: unknown, resolve: HostResolver): Promise<UrlCheckResult> {
  const parsed = targetUrlSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const params = issue && "params" in issue ? (issue.params as { code?: UrlRejectionCode } | undefined) : undefined;
    return { ok: false, code: params?.code ?? "url-invalida", message: issue?.message ?? "URL inválida." };
  }

  const url = parsed.data;
  const host = normalizeHostname(url);

  if (ipVersion(host) !== 0) {
    const rejection = checkResolvedAddresses([host]);
    return rejection ?? { ok: true, url, addresses: [host] };
  }

  if (isBlockedHostname(host)) {
    return { ok: false, code: "host-bloqueado", message: "Destino recusado: hostname interno ou reservado." };
  }

  let addresses: string[];
  try {
    addresses = await resolve(host);
  } catch {
    return { ok: false, code: "dns-falhou", message: "Não foi possível resolver o domínio." };
  }
  if (addresses.length === 0) {
    return { ok: false, code: "dns-falhou", message: "O domínio não tem endereços IP." };
  }

  return checkResolvedAddresses(addresses) ?? { ok: true, url, addresses };
}
