# Diário do projeto — 02/12/2026

Projeto: `projeto_molina_dev_main`

## Estado atual

A área **Ferramentas & Laboratórios de Segurança** foi implementada em `site/src/`, na rota `/ferramentas`. O projeto mantém Vite, React, TypeScript `strict` e o HTML pré-renderizado da Fase 1. A página inicial continua sem JavaScript em produção. A interface e a lógica de segurança estão concluídas. A função serverless que atende o Inspetor de Cabeçalhos ainda não foi integrada ao projeto, então o inspetor só vai funcionar de ponta a ponta na próxima sessão. Nenhum commit, push ou deploy foi realizado.

## O que foi avançado hoje

- **Rota `/ferramentas`** (`site/src/pages/FerramentasPage.tsx`):
  - mapa de rotas compartilhado entre cliente e pré-renderização (`site/src/routes.tsx`);
  - entrada de cliente própria (`site/src/tools-entry.tsx`);
  - geração de `dist/ferramentas/index.html` com título e descrição próprios;
  - link "Ferramentas" no menu da página inicial.
- **Inspetor de Cabeçalhos & Postura Web** (`site/src/components/tools/HeaderInspector.tsx`):
  - formulário acessível que envia a URL para `POST /api/tools/headers-check`;
  - exibição da nota, dos pontos e das recomendações de cada cabeçalho.
- **Simulador de Triagem Forense & Engenharia Social** (`site/src/components/tools/SocTriageSimulator.tsx`), com quatro cenários tipados em `site/src/data/security-scenarios.ts`:
  - fraude de pagamento por e-mail que imita a diretoria (BEC);
  - fadiga de MFA;
  - anexo `.lnk` que abre o PowerShell;
  - password spraying.

  Cada cenário traz evidências, conduta correta, indicadores e técnicas MITRE ATT&CK. Os domínios e IPs são reservados ou de documentação, para não imitar organizações reais.
- **Validação de URL e bloqueio anti-SSRF** (`site/src/lib/security/url-guard.ts` e `ip.ts`):
  - validação com Zod: somente `http:`/`https:`, sem credenciais na URL, somente portas padrão;
  - resolução DNS, com recusa do destino se qualquer endereço cair em loopback (`127.0.0.0/8`, `::1`), RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local (`169.254.0.0/16`, `fe80::/10`), CGNAT, ULA, metadados de nuvem (`169.254.169.254`, `169.254.170.2`, `100.100.100.200`, `fd00:ec2::254`) ou faixas reservadas, inclusive IPv4 mapeado em IPv6;
  - recusa de hostnames internos (`localhost`, `*.internal`, nomes sem ponto).
- **Pontuação dos cabeçalhos** (`site/src/lib/security/header-score.ts`):
  - avalia `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options` e `Referrer-Policy`;
  - pesos: CSP 30, HSTS 25 e 15 para cada um dos outros três;
  - notas: A ≥ 90, B ≥ 75, C ≥ 60, D ≥ 45, E ≥ 30 e F < 30;
  - recomendação objetiva de hardening para cada cabeçalho fraco ou ausente.
- **Rate limit** (`site/src/lib/security/rate-limit.ts`) e contrato de resposta da API (`site/src/lib/security/headers-check-types.ts`).
- **Ajustes de build:**
  - `site/vite.config.ts` gera o manifesto e a entrada de `/ferramentas`;
  - `site/scripts/prerender.mjs` injeta o script só nessa página e apaga o manifesto no fim do build;
  - `site/package.json` recebeu `zod` 4.6.7, `undici` 8.14.0 e `vitest` 5.1.2, com versão fixa, além do script `npm test`;
  - `site/tsconfig.json` passou a incluir `api` e `tests`.

## Decisões tomadas

- Manter Vite em vez de migrar para Next.js. O endpoint será uma função serverless da Vercel em `site/api/`, sem alterar a spec da Fase 1.
- Carregar JavaScript somente em `/ferramentas`. A página inicial segue como HTML estático.
- Deixar a lógica de segurança em `site/src/lib/security/`, sem dependências do Node, para poder testá-la e reutilizá-la na função serverless.
- Não integrar hoje a função serverless, os testes, a seção do `CLAUDE.md` nem o Git, por decisão de Molina.

## Testes e validações

- `npm run typecheck` sem erros ao final do dia.
- `npm run build` sem erros. A página inicial saiu sem `<script>`, e `/ferramentas` saiu pré-renderizada com o script da própria página.
- Em ambiente temporário, fora do repositório, a validação de URL, a pontuação e o rate limit passaram em 75 testes unitários, e a função serverless passou em 3 testes de fumaça. Esses arquivos ainda não estão no projeto.

## Pendências

- Integrar a função serverless `site/api/tools/headers-check.ts`. Sem ela, o Inspetor de Cabeçalhos mostra erro de conexão.
- Adicionar os testes unitários em `site/tests/unit/` (`url-guard.test.ts`, `header-score.test.ts`, `rate-limit.test.ts`). Até lá, `npm test` não encontra testes.
- Registrar a seção de regras anti-SSRF no `CLAUDE.md`.
- Inicializar o repositório Git, com `.gitignore` na raiz que ignore `node_modules/`, `dist/`, `.prerender/`, `.next/`, `.vercel/`, `.env*` e as seis bibliotecas de referência.
- Liberar em `.reversa/reversa-config.json` os caminhos `site/api/**`, `site/tests/**`, `CLAUDE.md` e `.gitignore` antes dessas etapas.

## Pontos de atenção

- **Teste local da API:** `npm run dev` (Vite) não atende `/api`. Para testar o inspetor localmente, usar `vercel dev`.
- **Empacotamento no primeiro deploy:** a função importa a lógica de `src/` com extensão `.js`. Isso precisa ser confirmado no primeiro deploy de preview na Vercel.
- **Rate limit global:** o limite em memória vale por instância da função. Para valer globalmente, criar uma regra de rate limit/WAF no Firewall da Vercel.

## Próximos passos

1. Liberar os caminhos pendentes no config do Reversa.
2. Integrar a função serverless, os testes e a seção do `CLAUDE.md`, e rodar `npm test`, `npm run typecheck` e `npm run build`.
3. Inicializar o Git e fazer o commit local, sem push.
4. Testar o inspetor de ponta a ponta com `vercel dev`.
