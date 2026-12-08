# Plano inicial do site pessoal e profissional de Molina

> Data de abertura: 2026-12-01  
> Escopo: planejamento greenfield com base no [requirements.md](requirements.md) e no [brief](newproject-brief.md).

## 1. Abordagem

Entregar primeiro as quatro seções do site com conteúdo legível e um caminho direto para contato. A identidade parte de uma base preta, tipografia com hierarquia clara e exemplos de trabalho que remetam a engenharia de software, automação e IA. A Fase 1 usa React, TypeScript e Tailwind CSS v4 via Vite, com deploy estático na Vercel. Os textos, tokens e arquivos estão no [documento de conteúdo e diretrizes visuais](fase-1-conteudo-e-diretrizes-visuais.md).

## 2. Etapas e resultados esperados

| Ordem | Etapa | Trabalho previsto | Resultado e dependência |
| --- | --- | --- | --- |
| 1 | Conteúdo e estrutura | Definir a sequência apresentação, atuação, projetos e contato. Redigir exemplos nas três categorias de projetos com problema técnico, abordagem e contribuição em termos anonimizados. | Conteúdo revisado quanto à clareza e à possibilidade de identificar pessoas ou clientes. O resumo do Shorts e o canal definitivo podem continuar pendentes. |
| 2 | Direção visual e componentes | Desenhar a hierarquia do hero, das áreas de atuação e dos projetos. Definir tipografia, contraste, espaçamento, estados do CTA e comportamento em telas estreitas. Documentar os caminhos das referências locais selecionadas. | Proposta visual revisável em telas estreita e ampla, com CTA de proposta identificável e estética coerente com o conteúdo técnico. Depende da estrutura da etapa 1. |
| 3 | Implementação futura | Montar a página em React, TypeScript e Tailwind CSS via Vite, em `site/`. Pré-renderizar as quatro seções no build estático para a Vercel. Implementar o CTA com acesso à seção de contato enquanto o destino profissional é validado. | Página navegável em ambiente de revisão. Depende da direção visual e da liberação dos caminhos do site pela Molina em `.reversa/reversa-config.json`. |
| 4 | Validação e lançamento | Revisar a anonimização, a apresentação em telas estreitas e amplas, o contraste, o foco, a navegação por teclado e toque, a semântica e os metadados. Confirmar o canal profissional, configurar o destino e testar o CTA de ponta a ponta. | Quatro seções e três categorias verificadas, canal de propostas funcional e conteúdo público revisado antes do lançamento. |

## 3. Decisões técnicas e referências

- 🟢 **Conteúdo principal em HTML semântico.** Pré-renderizar os componentes React durante o build para que a apresentação, a atuação, os projetos e o contato estejam disponíveis no HTML inicial. Usar títulos hierárquicos e metadados descritivos.
- 🟡 **Conteúdo de portfólio mantido junto da página na primeira versão.** A abordagem permite revisar as descrições antes de publicar. Persistência e integrações dependem do mecanismo de contato escolhido.
- 🟢 **Referências locais primeiro.** Usar coss.com/ui como referência de componentes estáticos e foco na Fase 1. Animata, React Bits, Animate UI, Motion e three.js seguem como referências para avaliar movimento avançado e 3D nas fases seguintes. Os seis caminhos consultados estão na [tabela de referências dos requisitos](requirements.md#2-contexto-e-referências). Preservar avisos de licença e verificar as restrições de Animate UI e React Bits antes de adaptar componentes.
- 🟡 **Avaliação visual.** Revisar se hierarquia, tipografia e elementos gráficos comunicam a atuação de Molina. Usar como apoio os playbooks homologados `design/design-ui-designer.md`, `design/design-ui-finish-gate-reviewer.md` e, se houver 3D, a orientação de frontend de `engineering/engineering-senior-developer.md`.

## 4. Pendências e dependências

| Item | Tratamento |
| --- | --- |
| Resumo ou transcrição do Shorts | Seguir com a identidade escura já aprovada. Revisitar a direção visual se Molina fornecer o resumo. |
| Canal profissional para propostas | Confirmar no lançamento. A confirmação e o teste do destino fazem parte do aceite de publicação. |
| Permissão de escrita | A configuração atual registra `allowLegacyEdits: false`. A etapa de implementação depende de liberação pela Molina para os caminhos do site. |
| Publicação estática | Configurar Vite na Vercel com diretório raiz `site`, comando `npm run build` e saída `dist`. |

## 5. Riscos e validação

- **Reidentificação de projetos.** Revisar em conjunto nomes, identificadores, endereços internos, capturas, links e métricas que possam identificar pessoas ou clientes. Publicar somente descrições técnicas que continuem seguras após essa revisão.
- **Perda de legibilidade ou desempenho com efeitos.** Verificar contraste e foco com o efeito ativo, testar com movimento reduzido e sem suporte a 3D e confirmar que a página e o CTA permanecem utilizáveis.
- **Contato indisponível no lançamento.** Testar o destino final a partir da versão de publicação por teclado e toque. Confirmar que o canal recebe a solicitação de proposta.
- **Descoberta incompleta.** Verificar títulos, regiões semânticas e metadados da página publicada. Confirmar que o conteúdo principal está disponível em HTML.

## 6. Critérios de pronto para lançamento

- [ ] Apresentação, atuação, projetos e contato funcionam em telas estreitas e amplas.
- [ ] As três categorias de projetos têm descrições técnicas anonimizadas e aprovadas para publicação.
- [ ] Contraste, foco, teclado, toque, semântica e metadados passaram pela revisão.
- [ ] O build estático passa na checagem do TypeScript, contém o conteúdo no HTML inicial e funciona na prévia da Vercel. Animações avançadas e 3D ficam fora da Fase 1.
- [ ] Molina confirmou o canal profissional e o CTA foi testado de ponta a ponta.
