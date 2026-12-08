# Fase 1 — Conteúdo e diretrizes visuais

> 01/12/2026 · Site pessoal e profissional de Molina.
> Base de trabalho: [requisitos](requirements.md) e [plano inicial](roadmap.md).

## Decisão técnica

A Fase 1 é uma página em português em `site/`, feita com React, TypeScript e Tailwind CSS v4 via Vite. Usar npm e o plug-in oficial `@tailwindcss/vite`, com tokens definidos no CSS do site. O build pré-renderiza as quatro seções em HTML usando os mesmos componentes React, de modo que títulos, conteúdo e links funcionem com JavaScript desativado.

Na Vercel, definir `site` como diretório raiz do projeto, usar o preset Vite, executar `npm run build` e publicar a saída estática `dist`. A página usa âncoras locais. Animações avançadas, fundos animados, WebGL e 3D ficam para fases posteriores. O contato usa um link profissional quando o destino for confirmado.

Fontes técnicas: [Pré-renderização no Vite](https://vite.dev/guide/ssr#pre-rendering-ssg), [Tailwind com Vite](https://tailwindcss.com/docs/installation/using-vite) e [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## Textos da página

### Apresentação

**H1:** Dados, automação e IA para resolver problemas de operação

Sou Molina, analista de dados, desenvolvedor e arquiteto de soluções com IA. Desenvolvo aplicações web, painéis e automações para ajudar equipes a organizar informações, acompanhar a operação e reduzir tarefas manuais.

**Botão:** Converse sobre seu projeto  
**Destino:** seção Contato (`#contato`).

### Atuação

**H2:** Atuação em dados, IA e automação

**Dados.** Organizo fontes de informação, defino indicadores e construo painéis para acompanhar o que muda na operação e orientar decisões.

**IA aplicada.** Projeto assistentes e fluxos que consultam informações, classificam solicitações e encaminham exceções para revisão humana.

**Automação e desenvolvimento web.** Integro sistemas e desenvolvo aplicações para reduzir etapas manuais, registrar o andamento do trabalho e facilitar o acompanhamento pela equipe.

### Projetos em destaque

**H2:** Projetos em destaque

Exemplos de como dados, automação e engenharia podem resolver problemas de operação.

Os três textos abaixo são casos ilustrativos em formato anonimizado, preparados a partir das categorias confirmadas. Exibir a indicação “Exemplo ilustrativo” enquanto os casos concretos não estiverem validados. A revisão de publicação deve verificar que as descrições não permitem identificar pessoas ou clientes.

| Título | Texto para publicação |
| --- | --- |
| **Triagem de solicitações com bot de IA** | Solicitações em texto livre precisam chegar à equipe certa. Neste exemplo, um bot organiza os pedidos por assunto e encaminha as situações ambíguas para revisão humana. A equipe recebe a categoria sugerida e o contexto necessário para decidir o próximo passo. |
| **Painel para acompanhar a operação** | Quando registros ficam espalhados, é difícil saber quais pendências merecem atenção. Neste exemplo, um painel reúne dados de rotina e mostra o volume por etapa e os itens que precisam de acompanhamento. Cada indicador tem uma definição explícita para que a equipe interprete os números da mesma forma. |
| **Revisão de acessos e rastreabilidade** | Em um sistema com diferentes perfis de uso, permissões acumuladas dificultam a revisão de acessos. Neste exemplo, a equipe documenta o que cada perfil pode fazer, revisa permissões e define quais mudanças precisam de registro para auditoria. |

### Contato

**H2:** Vamos conversar sobre seu projeto?

Se você precisa desenvolver uma aplicação web, automatizar um processo ou estruturar uma solução de dados ou IA, conte o que está tentando resolver. Na primeira conversa, podemos discutir o contexto, o resultado esperado e os próximos passos.

**Botão de lançamento:** Solicitar proposta  
**Destino:** canal profissional a confirmar com Molina. Exibir o botão na versão de publicação após validar o link. No ambiente de revisão, a chamada do hero leva à seção de contato.

**Título da página:** Molina | Dados, desenvolvimento e soluções com IA  
**Descrição da página:** Conheça o trabalho de Molina em análise de dados, desenvolvimento web, automação e arquitetura de soluções com IA. Explore projetos e converse sobre uma proposta.

## Diretrizes visuais

Usar superfícies opacas, divisórias discretas e um destaque azul-claro reservado a ações e foco. Organizar o hero em uma coluna de leitura. Apresentar os projetos como uma lista com títulos e divisórias, de modo que as descrições técnicas tenham espaço e mantenham a ordem de leitura em telas estreitas. Evitar efeitos que disputem atenção com os projetos, como brilho difuso, partículas decorativas e fundos animados.

| Token | Cor | Uso |
| --- | --- | --- |
| `background` | `#080A0D` | Fundo geral e hero. |
| `surface` | `#101419` | Blocos de conteúdo. |
| `surface-raised` | `#171C22` | Superfície de ênfase, como o bloco de contato. |
| `border` | `#2C3540` | Divisórias decorativas. |
| `text` | `#F3F5F7` | Títulos e texto principal. |
| `text-muted` | `#B6C0CC` | Descrições e rótulos secundários. |
| `accent` | `#A9E5F5` | Fundo do CTA primário e destaque pontual. |
| `accent-hover` | `#C9F2FC` | Fundo do CTA sob o ponteiro. |
| `accent-ink` | `#080A0D` | Texto sobre o CTA. |
| `focus-ring` | `#E1F7FF` | Contorno de foco visível. |

Usar a fonte sem serifa do sistema (`system-ui`, com fontes padrão do sistema operacional como fallback). Manter o texto corrido em até 65 caracteres por linha quando a largura permitir. Os valores abaixo são tamanho e entrelinha em pixels, com os equivalentes em unidades relativas na implementação.

| Elemento | Tela estreita | Tela ampla | Peso |
| --- | --- | --- | --- |
| H1 | 36 / 40 | 64 / 68 | 700 |
| H2 | 28 / 34 | 40 / 46 | 700 |
| H3 | 20 / 26 | 24 / 30 | 650 |
| Corpo | 16 / 26 | 18 / 28 | 400 |
| Rótulo secundário | 14 / 20 | 14 / 20 | 500 |
| CTA | 16 / 24 | 16 / 24 | 600 |

**Estados do CTA.** Usar texto escuro sobre `accent`, com área acionável de pelo menos 44 × 44 px. No hover, trocar o fundo para `accent-hover` e sublinhar o rótulo. No foco por teclado, aplicar contorno de 2 px em `focus-ring` com afastamento de 3 px sobre a superfície escura. Quando hover e foco coincidirem, manter o contorno. Os estados funcionam por mudança visual imediata.

O contraste calculado é de 9,30:1 para `text-muted` sobre `surface-raised`, 14,36:1 para o texto do CTA no estado padrão e 16,60:1 no hover. Conferir também o contraste e a visibilidade do foco no layout renderizado.

**Referências locais.** Usar o [botão do coss.com/ui](../ui-main/ui-main/packages/ui/src/components/button.tsx) como referência de foco e alvo de toque, e o [card do coss.com/ui](../ui-main/ui-main/packages/ui/src/components/card.tsx) como referência de hierarquia interna dos casos. O [inventário de referências](requirements.md#2-contexto-e-referências) cotado nos requisitos permanece disponível para fases futuras. O resumo do Shorts segue pendente.

## Ordem de implementação e arquivos

| Ordem | Arquivos | Entrega |
| --- | --- | --- |
| 1 | `site/.gitignore`, `site/package.json`, `site/package-lock.json`, `site/tsconfig.json`, `site/vite.config.ts` | Preparar o projeto Vite com React, TypeScript e Tailwind. Registrar e fixar dependências com o lockfile. |
| 2 | `site/index.html`, `site/src/main.tsx`, `site/src/App.tsx`, `site/src/content.ts` | Definir idioma, título e descrição. Montar as quatro seções, os três casos e a âncora de contato. |
| 3 | `site/src/styles.css`, `site/public/favicon.svg` | Aplicar os tokens, a tipografia, as regras responsivas e os estados de interação. Adicionar o favicon. |
| 4 | `site/src/entry-server.tsx`, `site/scripts/prerender.mjs` | Gerar o HTML estático da página durante o build e validar a saída em `site/dist/`. |

## Critérios de aceite

- [ ] A página em português exibe apresentação, atuação, projetos e contato nessa ordem. Há um H1, um H2 por seção subsequente e H3 para as frentes de atuação e os casos.
- [ ] Os três casos cobrem as categorias aprovadas, têm rotulagem fiel à origem e passam por revisão de anonimização. Título, metadados e links públicos preservam informações privadas.
- [ ] Em 320, 768 e 1440 px de largura, a hierarquia é legível e não há rolagem horizontal. Os tokens e o contraste são conferidos no layout.
- [ ] O CTA do hero chega ao contato por teclado e toque, com foco visível e área mínima de 44 × 44 px. Para lançar, Molina confirma o canal profissional e o link de proposta é testado de ponta a ponta.
- [ ] A checagem do TypeScript e o build terminam com sucesso. A saída em `site/dist/` contém as quatro seções e os metadados no HTML. Com JavaScript desativado, o conteúdo e os links continuam acessíveis.
- [ ] A prévia estática da Vercel serve a página inicial e seus recursos. O bundle não inclui bibliotecas de animação avançada, WebGL ou 3D.

## Caminhos a liberar para iniciar a codificação

Ao autorizar a implementação, Molina deve definir `allowLegacyEdits` como `true` e inserir em `allowedPaths` os caminhos abaixo, relativos à raiz do repositório.

- `site/src/**`
- `site/public/**`
- `site/scripts/prerender.mjs`
- `site/index.html`
- `site/package.json`
- `site/package-lock.json`
- `site/tsconfig.json`
- `site/vite.config.ts`
- `site/.gitignore`

O Tailwind é configurado via Vite e CSS. A lista de fontes não inclui `tailwind.config.*`, `postcss.config.*` ou `vercel.json`. `node_modules/`, `dist/` e a saída temporária da pré-renderização são gerados pelas ferramentas e devem ficar no ignore do site.
