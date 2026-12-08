# Requisitos iniciais do site pessoal e profissional de Molina

> Data de abertura: 2026-12-01  
> Status: rascunho inicial revisado por Molina  
> 🟢 Confirmado no brief, nas diretrizes do projeto ou na revisão de Molina. 🔴 Pendente.

## 1. Resumo executivo

O site apresenta a atuação de Molina como analista de dados, desenvolvedor e arquiteto de soluções com IA. Clientes de projetos web, automação, dados e IA e parceiros técnicos podem conhecer seu trabalho, explorar projetos e entrar em contato para conversar sobre uma proposta.

## 2. Contexto e referências

O site é greenfield. O [brief](newproject-brief.md) consolida o escopo e as restrições. As [diretrizes do site](../.reversa/context/referencias-site.md) orientam a escolha de componentes, animações e 3D.

| Referência local consultada | Padrão de referência |
| --- | --- |
| `animata-main/animata-main/animata/widget/direction-card.tsx` | Transições em cards. |
| `animate-ui-main/animate-ui-main/apps/v2/demos/react-aria/hover-card.tsx` | Prévia animada opcional para projetos. |
| `motion-main/motion-main/packages/framer-motion/src/utils/reduced-motion/use-reduced-motion.ts` | Respeito à preferência por movimento reduzido. |
| `react-bits-main/react-bits-main/src/content/Components/SpotlightCard/SpotlightCard.jsx` | Iluminação sutil em cards escuros. |
| `three.js-dev/three.js-dev/examples/webgl_geometry_cube.html` | Cena WebGL como referência técnica para 3D opcional. |
| `ui-main/ui-main/packages/ui/src/components/button.tsx` | Estados visuais e foco do CTA. |

As seis pastas são referências somente leitura. Ao adaptar um trecho, registrar a origem e preservar os avisos de licença. Animate UI e React Bits usam MIT + Commons Clause, com restrições específicas sobre venda e redistribuição. As outras quatro referências estão registradas como MIT.

Os playbooks homologados do The Agency `testing/testing-accessibility-auditor.md`, `marketing/marketing-seo-specialist.md` e `marketing/marketing-aeo-foundations.md` embasam os critérios aprovados de acessibilidade e descoberta de conteúdo.

## 3. Público e cenários de uso

| Público | Cenário |
| --- | --- |
| Clientes de projetos web, automação, dados e IA | Consultam a atuação e os projetos para avaliar aderência e iniciar uma proposta. |
| Parceiros técnicos | Consultam o perfil e os projetos para avaliar uma colaboração e entrar em contato. |

## 4. Regras de publicação

- **RN-01** 🟢 Preservar detalhes pessoais sensíveis em toda a superfície pública, incluindo textos, mídias, metadados e links.
- **RN-02** 🟢 Publicar somente descrições técnicas anonimizadas e seguras dos projetos. Omitir identificadores, dados sensíveis e informações pessoais privadas, inclusive combinações de detalhes que permitam reidentificação.

## 5. Requisitos funcionais

| ID | Requisito obrigatório | Critério de aceite |
| --- | --- | --- |
| RF-01 🟢 | Apresentar Molina em um hero de base preta. | O hero identifica a atuação em análise de dados, desenvolvimento e arquitetura de soluções com IA e oferece acesso à chamada principal. |
| RF-02 🟢 | Descrever a atuação profissional. | A seção explica as áreas de dados, IA e automação. |
| RF-03 🟢 | Expor os projetos em destaque. | A seção contempla automações e bots com IA, plataformas de gestão e painéis, e projetos de engenharia e segurança, com descrições técnicas anonimizadas e seguras. |
| RF-04 🟢 | Oferecer contato para propostas. | A chamada principal conduz à seção de contato ou ao canal profissional de propostas. Confirmar e testar o destino final no lançamento. |

## 6. Requisitos não funcionais

| ID | Tema | Requisito |
| --- | --- | --- |
| RNF-01 🟢 | Stack | Usar React, TypeScript e Tailwind CSS via Vite na Fase 1, com build estático para a Vercel. |
| RNF-02 🟢 | Identidade | Usar tema escuro de base preta e referências visuais de engenharia de software, automação e IA. Evitar clichês visuais de IA. |
| RNF-03 🟢 | Movimento e desempenho | Manter animações avançadas e 3D fora da Fase 1. Se adotados em fases futuras, carregar sob demanda, oferecer alternativa estática para 3D e animação contínua e respeitar `prefers-reduced-motion`. |
| RNF-04 🟢 | Acessibilidade e responsividade | Verificar contraste, foco visível, navegação por teclado e leitura em telas estreitas. Disponibilizar informação essencial e contato também por toque e teclado. |
| RNF-05 🟢 | Descoberta | Pré-renderizar o conteúdo principal em HTML semântico no build estático, com hierarquia de títulos e metadados descritivos. |

## 7. Critérios de aceitação

1. Em tela estreita e ampla, a pessoa visitante encontra as quatro seções, entende a atuação profissional e consegue acionar a chamada de contato.
2. Pelo teclado, a pessoa visitante identifica o foco da chamada principal e consegue chegar ao canal profissional aprovado.
3. Se houver efeitos, a preferência por movimento reduzido ou a indisponibilidade do 3D preserva os conteúdos e o acesso ao contato com uma alternativa estática.
4. A revisão de publicação confirma as três categorias de projetos e verifica se as descrições anonimizadas, os metadados e os links públicos preservam dados sensíveis e pessoais privados.
5. O HTML apresenta hierarquia de títulos e metadados descritivos. O conteúdo principal permanece legível e acessível em telas estreitas.

## 8. Prioridade MoSCoW

| Prioridade | Itens |
| --- | --- |
| Must | RF-01 a RF-04, RN-01, RN-02 e RNF-01 a RNF-05. |
| Fases futuras | Cena 3D decorativa e animações avançadas quando contribuírem para a apresentação. |
| Won’t nesta etapa | Implementação do site, alterações nas bibliotecas locais e chamadas pagas à API. |

## 9. Esclarecimentos

> Molina confirmou o uso de descrições técnicas anonimizadas, aprovou os critérios de acessibilidade, responsividade e descoberta e deixou a validação do canal profissional para o lançamento.

## 10. Lacunas

- 🔴 Resumo ou transcrição do Shorts. A especificação avança com a base preta e a estética de engenharia de software, automação e IA já confirmadas, sem atribuir orientações ao vídeo.
- 🔴 Canal profissional para propostas e destino final do CTA a confirmar no lançamento.

## 11. Histórico de alterações

| Data | Alteração |
| --- | --- |
| 2026-12-01 | Rascunho inicial com base no brief atualizado e nas referências locais. |
| 2026-12-01 | Registradas a aprovação dos critérios de revisão, a regra de anonimização e a confirmação do canal no lançamento. |
| 2026-12-01 | Definidos Vite e Vercel para a Fase 1. O [documento de conteúdo e diretrizes visuais](fase-1-conteudo-e-diretrizes-visuais.md) detalha textos, implementação futura e aceite. |
