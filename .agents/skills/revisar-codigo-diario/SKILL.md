---
name: revisar-codigo-diario
description: Revise código no fechamento do dia em um ou mais projetos, em qualquer linguagem. Use quando o usuário pedir revisão das alterações de hoje, conferência de código antes de encerrar ou uma lista priorizada de correções para amanhã. Examine commits, mudanças locais e arquivos novos, rode verificações pertinentes e entregue um relatório em português.
---

# Revisão de Código do Dia

## Definir o escopo

- Use os projetos, branches, PRs, arquivos ou intervalos que o usuário indicar. Para “neste projeto”, comece pelo projeto aberto. Para vários projetos, mantenha a branch, a base, as verificações e os achados associados a cada projeto. Se só parte dos projetos estiver acessível, revise essa parte e identifique a lacuna.
- Ao revisar “hoje” em um repositório Git, use o fuso do usuário. Adote `America/Sao_Paulo` se o fuso estiver indisponível. Tome como base o primeiro ancestral da linha principal da branch atual anterior ao início do dia, percorrendo os primeiros pais a partir de `HEAD` pela data do committer. Se todo o histórico disponível for do dia, revise desde o início desse histórico e indique se ele é raso. Uma base, um intervalo ou um PR indicados pelo usuário prevalecem sobre a data.
- Examine as mudanças consolidadas até `HEAD` e, no escopo da cópia local, as mudanças preparadas e não preparadas. Use `git status --short`, `git diff --cached`, `git diff` e `git ls-files --others --exclude-standard` conforme aplicável. Abra os arquivos novos relevantes. Se um problema aparecer apenas na versão preparada ou apenas na cópia de trabalho, indique onde ele existe. Em um repositório sem commits, comece pelos arquivos preparados e novos. Em um diff fornecido ou PR, limite-se à versão e ao contexto acessíveis.
- Sem Git ou comparação confiável, use os arquivos e diffs disponíveis e informe a cobertura real. Ignore artefatos gerados e dependências vendorizadas, salvo quando afetarem o comportamento em análise. Considere manifests, arquivos de lock, migrações e configurações quando suas mudanças forem relevantes.

## Investigar e verificar

1. Leia as regras do projeto. Entenda o comportamento esperado nas mudanças e acompanhe chamadores, testes, dados e configurações suficientes para confirmar o impacto.
2. Priorize erros funcionais, regressões, perda de dados e falhas de segurança defensivamente. Examine limites de entrada, tratamento de falhas e compatibilidade com dados ou configurações anteriores quando a mudança os afetar. Em pipelines de dados e ML, confira esquema, valores ausentes, duplicação em junções e vazamento entre treino e avaliação quando pertinentes. Registre lacunas de teste quando houver um caminho importante sem cobertura.
3. Use os comandos de testes, lint, tipos ou build indicados pelo projeto quando disponíveis e seguros no ambiente. Comece pelas verificações diretamente ligadas às mudanças e amplie conforme o alcance. Identifique o que passou, falhou ou ficou pendente e por quê. Só atribua uma falha à mudança se houver evidência.
4. Preserve os arquivos, a branch e a área de preparação durante a revisão. Evite comandos que alterem sistemas externos. Corrija código ou crie commits somente se o usuário pedir. Ao relatar um segredo exposto, cite o local sem reproduzir seu valor.

## Entregar o relatório

- Apresente o escopo revisado com projeto, branch ou PR, intervalo e cobertura de mudanças locais conforme aplicável.
- Liste primeiro os achados que exigem ação, por gravidade. Em cada um, cite `arquivo:linha` quando verificável, a condição em que ocorre, o impacto e a correção sugerida. Use **Crítica** para riscos graves como indisponibilidade generalizada, perda de dados ou exposição relevante, **Alta** para regressões importantes, **Média** para falhas de impacto limitado e **Baixa** para problemas concretos de baixo impacto. Evite preferências de estilo sem consequência observável.
- Registre as verificações e suas limitações. Separe dúvidas de achados confirmados. Se nada exigir ação, diga “Nenhum problema confirmado no escopo revisado”. Se não houver alterações, informe isso e encerre a revisão daquele projeto.
- Termine com até três prioridades para o próximo dia, vinculadas aos achados ou às verificações pendentes. Use um resumo geral curto quando houver vários projetos.
