/**
 * Cenários fictícios do Simulador de Triagem Forense & Engenharia Social.
 * Domínios usam sufixos reservados (.example, .test) e IPs de documentação (RFC 5737),
 * para não imitar organizações reais.
 */

export type ScenarioCategory = "Engenharia social" | "Identidade e acesso" | "Endpoint e forense";

export type Severity = "baixa" | "média" | "alta" | "crítica";

export type EvidenceKind = "cabeçalho de e-mail" | "corpo de e-mail" | "log de autenticação" | "log de endpoint" | "relato";

export type Evidence = { kind: EvidenceKind; label: string; content: string };

export type MitreTechnique = { id: string; name: string };

export type TriageOption = { id: string; text: string; correct: boolean; feedback: string };

export type SecurityScenario = {
  id: string;
  title: string;
  category: ScenarioCategory;
  severity: Severity;
  briefing: string;
  evidence: Evidence[];
  question: string;
  options: TriageOption[];
  indicators: string[];
  mitre: MitreTechnique[];
};

export const securityScenarios: SecurityScenario[] = [
  {
    id: "bec-troca-de-conta",
    title: "Pedido urgente de troca de conta bancária",
    category: "Engenharia social",
    severity: "alta",
    briefing:
      "O financeiro recebeu um e-mail em nome do diretor pedindo para atualizar os dados bancários de um fornecedor antes do pagamento de hoje.",
    evidence: [
      {
        kind: "cabeçalho de e-mail",
        label: "Cabeçalhos relevantes",
        content: [
          'From: "Carlos Diretor" <carlos.diretor@empresa.example>',
          "Reply-To: carlos.diretor@empresa-pagamentos.test",
          "Return-Path: <bounce@mailer-promo.test>",
          "Authentication-Results: spf=softfail smtp.mailfrom=mailer-promo.test;",
          "  dkim=none; dmarc=fail header.from=empresa.example",
        ].join("\n"),
      },
      {
        kind: "corpo de e-mail",
        label: "Trecho da mensagem",
        content:
          "Preciso que você altere hoje a conta do fornecedor para a nova conta abaixo. Estou em reunião, não consigo atender ligação. Não comente com ninguém até fecharmos.",
      },
    ],
    question: "Qual é a conduta mais adequada para o analista de triagem?",
    options: [
      {
        id: "a",
        text: "Responder ao e-mail pedindo confirmação dos dados antes de alterar a conta.",
        correct: false,
        feedback: "A resposta vai para o Reply-To controlado pelo atacante, que vai \"confirmar\" o pedido.",
      },
      {
        id: "b",
        text: "Não alterar a conta, confirmar com o diretor por um canal já conhecido, preservar o e-mail e abrir incidente de BEC.",
        correct: true,
        feedback:
          "Correto. Verificação fora de banda, preservação da evidência (com cabeçalhos completos) e registro do incidente para bloquear o domínio e alertar outras áreas.",
      },
      {
        id: "c",
        text: "Apagar o e-mail e seguir o dia, já que nada foi pago.",
        correct: false,
        feedback: "Apagar destrói a evidência e impede a busca por outras pessoas que receberam a mesma mensagem.",
      },
      {
        id: "d",
        text: "Fazer o pagamento, já que o remetente aparece com o nome do diretor.",
        correct: false,
        feedback: "O nome de exibição é trivial de falsificar. DMARC falhou e o Reply-To aponta para outro domínio.",
      },
    ],
    indicators: [
      "Reply-To em domínio diferente do From.",
      "SPF softfail, DKIM ausente e DMARC com falha para o domínio do remetente.",
      "Urgência, pedido de sigilo e recusa de contato por telefone.",
      "Mudança de dados bancários fora do processo formal.",
    ],
    mitre: [
      { id: "T1656", name: "Impersonation" },
      { id: "T1566", name: "Phishing" },
    ],
  },
  {
    id: "fadiga-mfa",
    title: "Sequência de notificações MFA durante a madrugada",
    category: "Identidade e acesso",
    severity: "crítica",
    briefing:
      "Uma colaboradora relata que recebeu várias notificações de aprovação no celular de madrugada e que \"apertou aprovar para parar\".",
    evidence: [
      {
        kind: "log de autenticação",
        label: "Provedor de identidade (UTC)",
        content: [
          "02:10:04  user=ana.souza  ip=203.0.113.45  geo=Exterior  mfa=push  result=DENIED",
          "02:10:51  user=ana.souza  ip=203.0.113.45  geo=Exterior  mfa=push  result=DENIED",
          "02:11:37  user=ana.souza  ip=203.0.113.45  geo=Exterior  mfa=push  result=DENIED",
          "02:12:20  user=ana.souza  ip=203.0.113.45  geo=Exterior  mfa=push  result=APPROVED",
          "02:14:02  user=ana.souza  action=New-InboxRule  forward_to=arquivo@caixa-externa.test",
        ].join("\n"),
      },
    ],
    question: "Qual é a classificação e a resposta correta?",
    options: [
      {
        id: "a",
        text: "Falso positivo: a própria usuária aprovou o acesso.",
        correct: false,
        feedback: "A aprovação veio após negações em sequência, de IP desconhecido, seguida de regra de encaminhamento.",
      },
      {
        id: "b",
        text: "Pedir que a usuária troque a senha no próximo login.",
        correct: false,
        feedback: "Insuficiente: a sessão do atacante continua válida e a regra de encaminhamento segue exfiltrando e-mails.",
      },
      {
        id: "c",
        text: "Conta comprometida: revogar sessões e tokens, redefinir a senha, remover a regra de encaminhamento, bloquear o IP e revisar o que foi acessado.",
        correct: true,
        feedback:
          "Correto. Contenção da identidade primeiro, depois erradicação da persistência (regra de caixa) e escopo do acesso. Vale migrar para MFA com number matching ou chave FIDO2.",
      },
      {
        id: "d",
        text: "Desativar o MFA da usuária para evitar novas notificações.",
        correct: false,
        feedback: "Remove o único controle que ainda gerava sinal e facilita novos acessos.",
      },
    ],
    indicators: [
      "Várias negações de push em poucos minutos seguidas de aprovação.",
      "IP e localização fora do padrão da usuária, em horário incomum.",
      "Criação de regra de encaminhamento para domínio externo logo após o login.",
    ],
    mitre: [
      { id: "T1621", name: "Multi-Factor Authentication Request Generation" },
      { id: "T1078", name: "Valid Accounts" },
      { id: "T1114.003", name: "Email Collection: Email Forwarding Rule" },
    ],
  },
  {
    id: "anexo-lnk",
    title: "Comprovante compactado que abriu o PowerShell",
    category: "Endpoint e forense",
    severity: "alta",
    briefing:
      "O EDR gerou alerta em uma estação do setor de compras logo após a abertura de um anexo recebido por e-mail.",
    evidence: [
      {
        kind: "relato",
        label: "Relato do usuário",
        content: "Abri o \"Comprovante_0921.zip\" e cliquei no arquivo de dentro, mas não apareceu nada.",
      },
      {
        kind: "log de endpoint",
        label: "Árvore de processos (EDR)",
        content: [
          "explorer.exe",
          " └─ Comprovante_0921.pdf.lnk",
          "     └─ powershell.exe -NoProfile -WindowStyle Hidden -EncodedCommand SQBFAFgA...",
          "         └─ conexão de saída para 198.51.100.23:443",
        ].join("\n"),
      },
    ],
    question: "Qual deve ser o primeiro passo da resposta?",
    options: [
      {
        id: "a",
        text: "Desligar a máquina imediatamente da tomada.",
        correct: false,
        feedback: "Desligar apaga memória volátil (processos, conexões, chaves em uso) que é evidência forense.",
      },
      {
        id: "b",
        text: "Rodar um antivírus completo e devolver a máquina se nada for encontrado.",
        correct: false,
        feedback: "Uma varredura limpa não prova ausência de comprometimento e altera o estado do disco.",
      },
      {
        id: "c",
        text: "Isolar a estação pela rede via EDR, preservar memória e artefatos, coletar hashes e buscar o mesmo anexo em outras caixas.",
        correct: true,
        feedback:
          "Correto. O isolamento contém o comando e controle sem perder a evidência volátil. A busca pelo anexo define o escopo do incidente.",
      },
      {
        id: "d",
        text: "Apagar o .zip da pasta Downloads e encerrar o alerta.",
        correct: false,
        feedback: "O payload já executou. Apagar o arquivo remove evidência e não remove a persistência.",
      },
    ],
    indicators: [
      "Extensão dupla (.pdf.lnk) escondendo um atalho executável.",
      "PowerShell oculto com comando codificado em Base64.",
      "Conexão de saída para IP sem relação com o negócio logo após a execução.",
    ],
    mitre: [
      { id: "T1566.001", name: "Phishing: Spearphishing Attachment" },
      { id: "T1204.002", name: "User Execution: Malicious File" },
      { id: "T1059.001", name: "Command and Scripting Interpreter: PowerShell" },
    ],
  },
  {
    id: "password-spraying",
    title: "Muitas contas, uma tentativa cada",
    category: "Identidade e acesso",
    severity: "média",
    briefing: "O SIEM agrupou falhas de login no portal externo vindas de um único endereço em 10 minutos.",
    evidence: [
      {
        kind: "log de autenticação",
        label: "Portal externo (resumo)",
        content: [
          "ip=192.0.2.77  janela=09:00-09:10  usuarios_distintos=148  falhas=147  sucessos=1",
          "senha_testada (hash idêntico em todas as tentativas)",
          "sucesso: user=joao.lima  09:07:12  user_agent=python-requests/2.x",
        ].join("\n"),
      },
    ],
    question: "Como classificar e responder?",
    options: [
      {
        id: "a",
        text: "Força bruta comum: bloquear apenas as contas com falha.",
        correct: false,
        feedback: "As contas com falha não são o risco. Bloqueá-las em massa ainda gera indisponibilidade para os usuários.",
      },
      {
        id: "b",
        text: "Password spraying: bloquear o IP, redefinir a senha de joao.lima, revogar a sessão e revisar a atividade após o login.",
        correct: true,
        feedback:
          "Correto. Uma senha contra muitas contas caracteriza spraying. A conta com sucesso é o foco: contenção, revisão pós-login e checagem de MFA.",
      },
      {
        id: "c",
        text: "Ignorar: 147 falhas mostram que a política de senha funcionou.",
        correct: false,
        feedback: "Houve um sucesso, e de um cliente automatizado. O atacante já tem uma conta válida.",
      },
      {
        id: "d",
        text: "Pedir a todos os 148 usuários que troquem a senha e encerrar o caso.",
        correct: false,
        feedback: "Não contém a sessão ativa nem investiga o que a conta comprometida acessou.",
      },
    ],
    indicators: [
      "Um IP testando muitas contas com uma única senha.",
      "Um sucesso no meio das falhas.",
      "User-agent de biblioteca de automação no login bem-sucedido.",
    ],
    mitre: [
      { id: "T1110.003", name: "Brute Force: Password Spraying" },
      { id: "T1078", name: "Valid Accounts" },
    ],
  },
];
