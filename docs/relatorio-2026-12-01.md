# Diário do projeto — 01/12/2026

Projeto: `projeto_molina_dev_main`

## Estado atual

A Fase 1 do site estático está concluída localmente. O build está em `site/dist/`. A prévia foi aberta no Microsoft Edge em `http://127.0.0.1:4173`, e o servidor respondeu com HTTP 200. Por decisão de Molina, a versão permanece sem publicação na Vercel.

## O que foi avançado hoje

- Iniciamos a especificação no modo guiado do Reversa. Registramos o brief, o público, o posicionamento profissional, os requisitos e o plano inicial em `_reversa_sdd/`.
- Definimos os textos, a paleta de base preta, a escala tipográfica e os estados de hover e foco do CTA no documento da Fase 1.
- Implementamos em `site/` as quatro seções em português: Apresentação, Atuação em Dados/IA/Automação, Projetos em Destaque e Contato. Os três casos anonimizados estão identificados como exemplos ilustrativos.
- Criamos a configuração de build, o lockfile, os metadados, o favicon e a pré-renderização que gera o HTML, o CSS e o favicon em `site/dist/`.

## Decisões tomadas

- Usar React, TypeScript, Tailwind CSS v4 e Vite, com HTML pré-renderizado no build. A integração do Tailwind usa o plug-in oficial de PostCSS configurado no Vite, pois o plug-in específico de Vite estava indisponível no cache e o registro npm estava inacessível no terminal.
- Usar tema escuro, superfícies opacas e azul-claro nas ações e no foco. Animações avançadas e 3D ficam para fases futuras. As seis bibliotecas de referência são somente leitura.
- Manter o CTA “Converse sobre seu projeto” apontando para `#contato`. O link “Solicitar proposta” fica oculto até a confirmação de um canal profissional. O HTML público contém apenas links internos de navegação e preserva os dados privados de contato.
- Adiar a publicação na Vercel por decisão de Molina. Nenhum push, deploy ou chamada paga à API foi realizado.

## Testes e validações

- A checagem do TypeScript, o build e a pré-renderização passaram, inclusive após uma instalação limpa com `npm ci` em cópia temporária do projeto.
- Validamos o HTML estático com JavaScript desativado em 320, 768 e 1440 px, sem rolagem horizontal. Testamos o CTA com hover, foco visível, navegação por teclado e acionamento por toque.
- Na revisão final, as seis âncoras apontaram para destinos válidos. A página, o CSS e o favicon responderam com HTTP 200 na prévia local. O HTML continha as quatro seções e os metadados, sem e-mail ou telefone privado.
- A prévia local foi aberta no Microsoft Edge. A configuração para uma futura prévia na Vercel foi conferida: preset Vite, raiz `site`, comando `npm run build` e saída `dist`.

## Pendências

- Resumo ou transcrição do Shorts de referência.
- Confirmação do canal profissional de contato e teste de ponta a ponta do link “Solicitar proposta”.
- Validação de casos concretos antes de substituir os exemplos ilustrativos.
- Prévia e publicação na Vercel, condicionadas a uma decisão posterior de Molina.

## Próximos passos

1. Retomar pela leitura deste diário e pela revisão da prévia local, se necessário.
2. Confirmar o canal profissional, configurar e testar o link de proposta e revisar os casos caso haja material validado.
3. Executar a prévia na Vercel somente quando Molina autorizar essa etapa.
