# Reversa

> Framework de Engenharia Reversa instalado neste projeto.

## Como usar

Use o fluxo adequado no chat:

- `/reversa` — descobrir e documentar um sistema existente
- `/reversa-new` — criar PRD e specs para um projeto novo
- `/reversa-forward` — implementar ou evoluir código a partir das specs
- `/reversa-migrate` — planejar a migração de um sistema legado
- `/reversa-docs` — gerar o mini-site visual da documentação
- `/impeccable` — design de front-end: criticar, auditar e polir interfaces (Impeccable, Apache 2.0)
- `/reversa-agents-help` — consultar o catálogo completo de agentes

## Comportamento ao ativar

Quando o usuário digitar `/reversa` ou a palavra `reversa` sozinha em uma mensagem:

1. Ative o skill `reversa` disponível em `.claude/skills/reversa/SKILL.md`
2. Se não encontrar em `.claude/skills/`, tente `.agents/skills/reversa/SKILL.md`
3. Leia o SKILL.md na íntegra e siga exatamente as instruções do Reversa

## Regra não-negociável

Por padrão, nunca apague, modifique ou sobrescreva arquivos pré-existentes do projeto legado:
o Reversa escreve apenas em `.reversa/`, `_reversa_sdd/`, `_reversa_docs/`, `_reversa_forward/`, `_reversa_bugs/` e `_reversa_refactor/`.
A única exceção é a política configurável abaixo, controlada exclusivamente pelo usuário.

Antes de criar, modificar ou apagar qualquer arquivo fora das pastas próprias do Reversa, leia `.reversa/reversa-config.json` e obedeça ao resultado:

- Arquivo ausente, JSON inválido ou campo com tipo errado: trate como `allowLegacyEdits: false` (falha segura, nenhuma escrita fora das pastas do Reversa).
- `allowLegacyEdits: false`: recuse a escrita, informando o caminho recusado, o estado atual da config e o que o usuário deve editar para liberar.
- `allowLegacyEdits: true` com `allowedPaths` não vazio: escreva apenas em caminhos que casem com algum glob da lista (globs relativos à raiz do projeto, com `/`, suportando `*` e `**`).
- `allowLegacyEdits: true` com `allowedPaths` vazio ou ausente: projeto liberado; avise uma vez por sessão que a liberação é irrestrita.

Nunca crie nem edite `.reversa/reversa-config.json` por iniciativa própria: pedido na conversa não é liberação implícita, alterações nesse arquivo são ato exclusivo do usuário.

## Referências obrigatórias do site (projeto_molina_dev_main)

Ao especificar, documentar ou evoluir o site deste projeto, todo agente do Reversa deve primeiro ler `.reversa/context/referencias-site.md` e usar como referência:

1. `animata-main/`: Animata (animações de interação e efeitos visuais, React + Tailwind)
2. `animate-ui-main/`: Animate UI (primitivas animadas para Radix UI, Base UI e React Aria, feitas com Motion)
3. `motion-main/`: Motion (biblioteca de animação para JavaScript, React e Vue)
4. `react-bits-main/`: React Bits (componentes e fundos animados para React)
5. `three.js-dev/`: three.js (biblioteca 3D, WebGL e WebGPU)
6. `ui-main/`: coss.com/ui (design system do Cal.com)
7. Documento `O Segredo para Seu Site com IA Parecer de R$ 10.000`: referência de direção visual e de qualidade (hoje contém só um link de vídeo; não inferir o conteúdo, pedir resumo à Molina quando precisar)

Regras:

- Buscar componentes, animações e padrões visuais primeiro nessas bibliotecas e citar na spec o caminho local usado.
- Essas pastas são referência de terceiros, não código do site: somente leitura, e não devem ser tratadas como sistema legado no `/reversa`. O site é greenfield: começar por `/reversa-new`.
- Implementação do site ainda não iniciada. A política de `.reversa/reversa-config.json` continua valendo; liberar escrita é ato exclusivo da Molina.

### Referências seletivas — The Agency (`agency-agents-main`)

- Diretório base local: `C:\Users\Usuario\Downloads\agency-agents-main\agency-agents-main` (fora do projeto, somente leitura).
- Consultar **sob demanda**, apenas 1 a 3 playbooks por tarefa, em conjunto com as 6 bibliotecas locais e o guia "O Segredo para Seu Site com IA Parecer de R$ 10.000". **Nunca** carregar o inventário inteiro no contexto.
- Especialistas homologados (detalhes de quando usar em `.reversa/context/referencias-site.md`, seção 5):
  - `design/design-ui-designer.md`: sistemas de design, consistência visual e padrões de componentes
  - `design/design-ui-finish-gate-reviewer.md`: revisão anti-visual genérico de IA e critério objetivo de acabamento
  - `engineering/engineering-senior-developer.md`: frontend avançado e integração com Three.js (ignorar as partes de Laravel/Livewire/FluxUI)
  - `marketing/marketing-seo-specialist.md`: otimização técnica e estrutural para busca orgânica
  - `marketing/marketing-aeo-foundations.md`: estrutura amigável a crawlers e agentes de IA
  - `testing/testing-accessibility-auditor.md`: conformidade WCAG, contraste e navegação por teclado
