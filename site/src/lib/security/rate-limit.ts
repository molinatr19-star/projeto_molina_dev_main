/**
 * Limite de requisições por janela deslizante, em memória.
 * Em funções serverless a memória é por instância: serve como primeira barreira.
 * Para limite global, somar uma regra de rate limit no Firewall da Vercel.
 */

export type RateLimitDecision = { allowed: boolean; remaining: number; retryAfterSeconds: number };

export type RateLimiter = { check(key: string): RateLimitDecision };

export function createRateLimiter(options: {
  limit: number;
  windowMs: number;
  now?: () => number;
  maxKeys?: number;
}): RateLimiter {
  const { limit, windowMs, now = Date.now, maxKeys = 5000 } = options;
  const hits = new Map<string, number[]>();

  const prune = (current: number) => {
    for (const [key, times] of hits) {
      if (times.every((t) => current - t >= windowMs)) hits.delete(key);
    }
  };

  return {
    check(key) {
      const current = now();
      if (hits.size > maxKeys) prune(current);

      const recent = (hits.get(key) ?? []).filter((t) => current - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        const retryAfterMs = windowMs - (current - recent[0]!);
        return { allowed: false, remaining: 0, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
      }
      recent.push(current);
      hits.set(key, recent);
      return { allowed: true, remaining: limit - recent.length, retryAfterSeconds: 0 };
    },
  };
}
