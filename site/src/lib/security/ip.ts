/**
 * Classificação de endereços IP para a defesa anti-SSRF.
 * Código puro (sem APIs do Node) para poder ser testado e reutilizado.
 */

export type BlockedReason = "loopback" | "privada" | "link-local" | "metadados" | "reservada";

export type IpVerdict =
  | { blocked: false }
  | { blocked: true; reason: BlockedReason; detail: string };

type Ipv4Range = { base: number; prefix: number; reason: BlockedReason; detail: string };

const CLOUD_METADATA_V4 = new Set([
  "169.254.169.254", // AWS, GCP, Azure, Oracle, DigitalOcean
  "169.254.170.2", // AWS ECS task metadata
  "100.100.100.200", // Alibaba Cloud
]);

const CLOUD_METADATA_V6 = new Set(["fd00:ec2:0:0:0:0:0:254"]); // AWS IMDS IPv6

const IPV4_BLOCKED_RANGES: Ipv4Range[] = [
  { base: ipv4ToInt([0, 0, 0, 0]), prefix: 8, reason: "reservada", detail: "0.0.0.0/8 (rede atual)" },
  { base: ipv4ToInt([10, 0, 0, 0]), prefix: 8, reason: "privada", detail: "10.0.0.0/8 (RFC 1918)" },
  { base: ipv4ToInt([100, 64, 0, 0]), prefix: 10, reason: "privada", detail: "100.64.0.0/10 (CGNAT)" },
  { base: ipv4ToInt([127, 0, 0, 0]), prefix: 8, reason: "loopback", detail: "127.0.0.0/8 (loopback)" },
  { base: ipv4ToInt([169, 254, 0, 0]), prefix: 16, reason: "link-local", detail: "169.254.0.0/16 (link-local)" },
  { base: ipv4ToInt([172, 16, 0, 0]), prefix: 12, reason: "privada", detail: "172.16.0.0/12 (RFC 1918)" },
  { base: ipv4ToInt([192, 0, 0, 0]), prefix: 24, reason: "reservada", detail: "192.0.0.0/24 (IETF)" },
  { base: ipv4ToInt([192, 0, 2, 0]), prefix: 24, reason: "reservada", detail: "192.0.2.0/24 (documentação)" },
  { base: ipv4ToInt([192, 88, 99, 0]), prefix: 24, reason: "reservada", detail: "192.88.99.0/24 (relay 6to4)" },
  { base: ipv4ToInt([192, 168, 0, 0]), prefix: 16, reason: "privada", detail: "192.168.0.0/16 (RFC 1918)" },
  { base: ipv4ToInt([198, 18, 0, 0]), prefix: 15, reason: "reservada", detail: "198.18.0.0/15 (benchmark)" },
  { base: ipv4ToInt([198, 51, 100, 0]), prefix: 24, reason: "reservada", detail: "198.51.100.0/24 (documentação)" },
  { base: ipv4ToInt([203, 0, 113, 0]), prefix: 24, reason: "reservada", detail: "203.0.113.0/24 (documentação)" },
  { base: ipv4ToInt([224, 0, 0, 0]), prefix: 4, reason: "reservada", detail: "224.0.0.0/4 (multicast)" },
  { base: ipv4ToInt([240, 0, 0, 0]), prefix: 4, reason: "reservada", detail: "240.0.0.0/4 (reservada e broadcast)" },
];

function ipv4ToInt(octets: readonly number[]): number {
  return ((octets[0]! << 24) | (octets[1]! << 16) | (octets[2]! << 8) | octets[3]!) >>> 0;
}

function inIpv4Range(value: number, range: Ipv4Range): boolean {
  const mask = range.prefix === 0 ? 0 : (0xffffffff << (32 - range.prefix)) >>> 0;
  return (value & mask) >>> 0 === (range.base & mask) >>> 0;
}

/** Aceita somente a forma decimal canônica (a mesma que o DNS e o parser de URL devolvem). */
export function parseIPv4(input: string): number[] | null {
  const parts = input.split(".");
  if (parts.length !== 4) return null;
  const octets: number[] = [];
  for (const part of parts) {
    if (!/^(0|[1-9]\d{0,2})$/.test(part)) return null;
    const value = Number(part);
    if (value > 255) return null;
    octets.push(value);
  }
  return octets;
}

/** Converte IPv6 (com "::", sufixo IPv4 e zona "%eth0") em 8 grupos de 16 bits. */
export function parseIPv6(input: string): number[] | null {
  let text = input.trim().toLowerCase();
  if (text.startsWith("[") && text.endsWith("]")) text = text.slice(1, -1);
  const zone = text.indexOf("%");
  if (zone !== -1) text = text.slice(0, zone);
  if (!text.includes(":")) return null;

  let tail: number[] = [];
  const lastColon = text.lastIndexOf(":");
  const lastPart = text.slice(lastColon + 1);
  if (lastPart.includes(".")) {
    const v4 = parseIPv4(lastPart);
    if (!v4) return null;
    tail = [(v4[0]! << 8) | v4[1]!, (v4[2]! << 8) | v4[3]!];
    text = text.slice(0, lastColon + 1) + "0:0";
  }

  const doubleColon = text.split("::");
  if (doubleColon.length > 2) return null;

  const parseGroups = (chunk: string): number[] | null => {
    if (chunk === "") return [];
    const groups: number[] = [];
    for (const group of chunk.split(":")) {
      if (!/^[0-9a-f]{1,4}$/.test(group)) return null;
      groups.push(parseInt(group, 16));
    }
    return groups;
  };

  const head = parseGroups(doubleColon[0]!);
  const rest = doubleColon.length === 2 ? parseGroups(doubleColon[1]!) : [];
  if (!head || !rest) return null;

  let groups: number[];
  if (doubleColon.length === 2) {
    const missing = 8 - head.length - rest.length;
    if (missing < 1) return null;
    groups = [...head, ...new Array<number>(missing).fill(0), ...rest];
  } else {
    groups = head;
  }
  if (groups.length !== 8) return null;

  if (tail.length === 2) {
    groups[6] = tail[0]!;
    groups[7] = tail[1]!;
  }
  return groups;
}

function classifyIPv4(octets: number[]): IpVerdict {
  const text = octets.join(".");
  if (CLOUD_METADATA_V4.has(text)) {
    return { blocked: true, reason: "metadados", detail: `${text} (endpoint de metadados de nuvem)` };
  }
  const value = ipv4ToInt(octets);
  for (const range of IPV4_BLOCKED_RANGES) {
    if (inIpv4Range(value, range)) return { blocked: true, reason: range.reason, detail: range.detail };
  }
  return { blocked: false };
}

function embeddedIPv4(groups: number[]): number[] {
  return [groups[6]! >> 8, groups[6]! & 0xff, groups[7]! >> 8, groups[7]! & 0xff];
}

function classifyIPv6(groups: number[]): IpVerdict {
  const key = groups.map((g) => g.toString(16)).join(":");
  if (CLOUD_METADATA_V6.has(key)) {
    return { blocked: true, reason: "metadados", detail: "fd00:ec2::254 (endpoint de metadados de nuvem)" };
  }

  const firstSixZero = groups.slice(0, 6).every((g) => g === 0);
  const firstFiveZero = groups.slice(0, 5).every((g) => g === 0);

  if (groups.every((g) => g === 0)) return { blocked: true, reason: "reservada", detail: ":: (não especificado)" };
  if (firstSixZero && groups[6] === 0 && groups[7] === 1) {
    return { blocked: true, reason: "loopback", detail: "::1 (loopback)" };
  }
  // ::ffff:a.b.c.d (IPv4 mapeado) e ::a.b.c.d (IPv4 compatível, obsoleto): vale a regra do IPv4 embutido.
  if ((firstFiveZero && groups[5] === 0xffff) || firstSixZero) {
    const inner = classifyIPv4(embeddedIPv4(groups));
    return inner.blocked ? inner : { blocked: true, reason: "reservada", detail: "IPv4 embutido em IPv6" };
  }

  const first = groups[0]!;
  if ((first & 0xfe00) === 0xfc00) return { blocked: true, reason: "privada", detail: "fc00::/7 (ULA)" };
  if ((first & 0xffc0) === 0xfe80) return { blocked: true, reason: "link-local", detail: "fe80::/10 (link-local)" };
  if ((first & 0xffc0) === 0xfec0) return { blocked: true, reason: "privada", detail: "fec0::/10 (site-local)" };
  if ((first & 0xff00) === 0xff00) return { blocked: true, reason: "reservada", detail: "ff00::/8 (multicast)" };

  // Fora de 2000::/3 não existe unicast global roteável: bloqueia (inclui NAT64 64:ff9b::/96 e 100::/64).
  if ((first & 0xe000) !== 0x2000) return { blocked: true, reason: "reservada", detail: "fora de 2000::/3" };
  if (first === 0x2001 && groups[1] === 0x0db8) {
    return { blocked: true, reason: "reservada", detail: "2001:db8::/32 (documentação)" };
  }
  if (first === 0x2001 && groups[1] === 0) return { blocked: true, reason: "reservada", detail: "2001::/32 (Teredo)" };
  if (first === 0x2002) return { blocked: true, reason: "reservada", detail: "2002::/16 (6to4)" };

  return { blocked: false };
}

/** Indica se o texto é um IP literal (4 ou 6) reconhecido por este módulo. */
export function ipVersion(address: string): 4 | 6 | 0 {
  if (parseIPv4(address)) return 4;
  if (parseIPv6(address)) return 6;
  return 0;
}

/**
 * Decide se o servidor pode conectar no endereço.
 * Falha segura: qualquer coisa que não seja IP reconhecível é bloqueada.
 */
export function classifyIp(address: string): IpVerdict {
  const v4 = parseIPv4(address);
  if (v4) return classifyIPv4(v4);
  const v6 = parseIPv6(address);
  if (v6) return classifyIPv6(v6);
  return { blocked: true, reason: "reservada", detail: `endereço não reconhecido: ${address}` };
}

export function isBlockedIp(address: string): boolean {
  return classifyIp(address).blocked;
}
