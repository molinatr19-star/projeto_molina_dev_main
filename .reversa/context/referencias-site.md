# Referências obrigatórias para o site — projeto_molina_dev_main

> Registrado em 2026-11-30, na instalação do Reversa v1.3.6.
> Este arquivo é contexto permanente do projeto. Todo agente do Reversa deve lê-lo antes de especificar, documentar, planejar ou implementar qualquer parte do site.

## 1. Regra

Quando o Reversa e seus agentes forem especificar, documentar ou evoluir o site deste projeto, devem consultar e usar como referência:

- as 6 bibliotecas/ferramentas locais da seção 3;
- o documento de referência da seção 4;
- sob demanda, os playbooks homologados do The Agency da seção 5 (no máximo 1 a 3 por tarefa).

Isso vale, entre outros, para `/reversa-new`, `/reversa-forward`, `/reversa-requirements`, `/reversa-plan`, `/reversa-coding`, `/reversa-design-system`, `/reversa-designer`, `/reversa-screen-translator`, `/reversa-docs` e `/impeccable`.

Ao escolher um componente, animação, efeito ou padrão visual:

1. Procurar primeiro nas bibliotecas locais da seção 3.
2. Citar na spec o caminho local usado como referência (ex.: `react-bits-main/react-bits-main/src/content/Backgrounds/...`).
3. Só propor algo fora dessas bibliotecas quando nenhuma delas cobrir a necessidade, e justificar na spec.

## 2. Natureza dessas pastas

- São material de referência de terceiros, não código-fonte do site.
- O site ainda não existe (projeto greenfield). Fluxo indicado para começar: `/reversa-new`, e depois `/reversa-forward`.
- Não fazer engenharia reversa dessas pastas como se fossem o sistema legado do projeto. No `/reversa` (Scout e Arqueólogo), tratá-las como dependências de referência, não como módulos do projeto.
- Somente leitura: nunca editar, apagar, mover nem reformatar arquivos dentro delas.
- Ao usar um componente, copiar ou adaptar o trecho para o código do site (quando a implementação for liberada), sem alterar a pasta de origem.
- Cada pasta tem um nível aninhado com o mesmo nome (ex.: `motion-main/motion-main/`). Algumas trazem `CLAUDE.md`/`AGENTS.md` próprios: valem só para quem desenvolve aquela biblioteca, não para este projeto.

## 3. Bibliotecas e ferramentas locais

| # | Pasta | O que é | Pontos de entrada | Licença |
|---|-------|---------|-------------------|---------|
| 1 | `animata-main/` | Animata v4.0.0: animações de interação e efeitos visuais prontos para copiar e colar (React + Tailwind) | `animata/` (componentes por categoria: hero, background, card, scroll, text etc.), `content/docs/` | MIT |
| 2 | `animate-ui-main/` | Animate UI v1.0.27: primitivas animadas para Radix UI, Base UI e React Aria, feitas com Motion; compatíveis com componentes shadcn/ui | `packages/react/`, `apps/v2/`, `skills/animate-ui/SKILL.md` | MIT + Commons Clause |
| 3 | `motion-main/` | Motion (antigo Framer Motion): biblioteca de animação para JavaScript, React e Vue | `packages/motion/`, `packages/framer-motion/`, `packages/motion-dom/` | MIT |
| 4 | `react-bits-main/` | React Bits: mais de 215 componentes e fundos animados para React | `src/content/` (Animations, Backgrounds, Components, Micro, TextAnimations) | MIT + Commons Clause |
| 5 | `three.js-dev/` | three.js v0.187.0: biblioteca 3D (WebGL e WebGPU) | `src/`, `examples/`, `docs/`, `manual/`, `llms.txt` | MIT |
| 6 | `ui-main/` | coss.com/ui: design system oficial do Cal.com (inclui o legado Origin UI) | `packages/ui/`, `apps/ui/`, `apps/origin/` | MIT |

Pontos de atenção:

- Licença MIT + Commons Clause (Animate UI e React Bits): usar componentes dentro do site é permitido; revender os componentes em si como produto não é. Registrar a origem na spec. Conferir o `LICENSE.md` de cada pasta antes de uso comercial.
- Coerência de stack: Animate UI depende do Motion; Animata, React Bits e coss.com/ui usam React + Tailwind. Ao definir a stack do site, priorizar combinações compatíveis entre essas bibliotecas.
- Peso e desempenho: three.js e fundos animados são pesados. Toda spec que usar 3D ou animação contínua deve prever carregamento sob demanda, fallback estático e respeito a `prefers-reduced-motion`.

## 4. Documento de referência

- Arquivo: `O Segredo para Seu Site com IA Parecer de R$ 10.000` (na raiz do projeto, sem extensão).
- Conteúdo atual do arquivo: apenas um link para um vídeo curto do YouTube (`https://youtube.com/shorts/ioGnq1AxQ_w`).
- Uso: é a referência de direção visual e de qualidade do site (site feito com IA que não pareça genérico).
- Limite: o conteúdo do vídeo não está transcrito no projeto. Os agentes não devem inventar nem supor o que o vídeo diz. Se precisarem das orientações dele, devem pedir à Molina um resumo ou transcrição e registrar a resposta neste arquivo ou em `_reversa_sdd/`.
- Somente leitura: não renomear, mover nem editar este arquivo.

## 5. Referências seletivas — The Agency (`agency-agents-main`)

- Diretório base local (fora do projeto): `C:\Users\Usuario\Downloads\agency-agents-main\agency-agents-main`
- Licença: MIT.
- Regra de uso: consultar **sob demanda**, apenas 1 a 3 playbooks por tarefa, sempre em conjunto com as 6 bibliotecas da seção 3 e o guia da seção 4.
- **Nunca** carregar o inventário inteiro no contexto (o repositório tem cerca de 330 arquivos `.md`). Não listar nem ler outros playbooks além dos homologados abaixo, salvo pedido explícito da Molina.
- Somente leitura: não editar, mover nem copiar o diretório para dentro do projeto.
- Os playbooks são guias de papel e critério; não substituem as regras deste projeto nem a política da seção 6. Em conflito, valem as regras do projeto.

Especialistas homologados (caminhos relativos ao diretório base):

| Playbook | Uso neste projeto | Quando consultar |
|----------|-------------------|------------------|
| `design/design-ui-designer.md` | Sistemas de design, consistência visual e padrões de componentes | Specs de design system, tokens e componentes (`/reversa-design-system`, `/reversa-designer`, `/impeccable`) |
| `design/design-ui-finish-gate-reviewer.md` | Revisão anti-visual genérico de IA e critério objetivo de acabamento | Revisão de specs e telas antes de aprovar (`/reversa-audit`, `/reversa-quality`, `/impeccable`); complementa o guia da seção 4 |
| `engineering/engineering-senior-developer.md` | Frontend avançado e integração com Three.js | Specs e planos com 3D ou animação complexa (`/reversa-plan`, `/reversa-coding`). Usar só as partes de frontend, CSS avançado e Three.js; ignorar Laravel/Livewire/FluxUI, que não fazem parte da stack |
| `marketing/marketing-seo-specialist.md` | Otimização técnica e estrutural para busca orgânica | Requisitos de SEO técnico, metadados e estrutura de páginas (`/reversa-requirements`, `/reversa-new`) |
| `marketing/marketing-aeo-foundations.md` | Estrutura amigável a crawlers e agentes de IA (llms.txt, robots.txt, Markdown estruturado) | Requisitos de AEO e arquivos de descoberta (`/reversa-requirements`, `/reversa-plan`) |
| `testing/testing-accessibility-auditor.md` | Conformidade WCAG, contraste e navegação por teclado | Critérios de aceite e auditoria de acessibilidade (`/reversa-requirements`, `/reversa-audit`, `/reversa-quality`) |

Observação: o diretório fica fora da raiz do projeto. Engines com sandbox restrito à pasta do projeto (Codex, Gemini CLI) podem não conseguir lê-lo; nesse caso, o agente deve avisar e pedir à Molina o trecho necessário, sem inventar o conteúdo do playbook.

## 6. Política de escrita nesta etapa

- `.reversa/reversa-config.json` está em `allowLegacyEdits: false` e `allowedPaths: []`. Nenhum agente escreve fora das pastas do Reversa (`.reversa/`, `_reversa_sdd/`, `_reversa_docs/`, `_reversa_forward/`, `_reversa_bugs/`, `_reversa_refactor/`).
- A implementação do site ainda não foi iniciada. Liberar escrita é decisão exclusiva da Molina, editando `.reversa/reversa-config.json` manualmente.
- Mesmo após a liberação, as 6 pastas da seção 3 e o documento da seção 4 continuam somente leitura. Ao liberar, a Molina deve listar em `allowedPaths` apenas as pastas do site (ex.: `site/**`), nunca essas pastas.
