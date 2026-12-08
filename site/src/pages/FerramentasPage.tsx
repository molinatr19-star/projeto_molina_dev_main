import { HeaderInspector } from "../components/tools/HeaderInspector";
import { SocTriageSimulator } from "../components/tools/SocTriageSimulator";
import { securityScenarios } from "../data/security-scenarios";

export function FerramentasPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className="site-header">
        <div className="page-width header-layout">
          <a className="wordmark" href="/">Molina<span aria-hidden="true">.</span></a>
          <nav aria-label="Seções da página de ferramentas">
            <ul className="nav-list flex flex-wrap">
              <li><a href="#inspetor">Inspetor de cabeçalhos</a></li>
              <li><a href="#simulador">Simulador de triagem</a></li>
              <li><a href="/">Voltar ao início</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section aria-labelledby="titulo-ferramentas" className="hero page-width tools-hero">
          <h1 id="titulo-ferramentas">Ferramentas e laboratórios de segurança</h1>
          <p>
            Dois exercícios práticos de AppSec e defesa cibernética: medir a postura de cabeçalhos HTTP de um site
            e treinar a triagem de incidentes de engenharia social e forense, com base em evidências.
          </p>
        </section>

        <section id="inspetor" aria-labelledby="titulo-inspetor" className="practice">
          <div className="page-width section-space">
            <h2 id="titulo-inspetor">Inspetor de cabeçalhos e postura web</h2>
            <p className="section-intro">
              Avalia Strict-Transport-Security, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options e
              Referrer-Policy. Gera uma nota de A a F e recomendações objetivas de hardening.
            </p>
            <HeaderInspector />
          </div>
        </section>

        <section id="simulador" aria-labelledby="titulo-simulador" className="page-width section-space">
          <h2 id="titulo-simulador">Simulador de triagem forense e engenharia social</h2>
          <p className="section-intro">
            Casos fictícios inspirados em rotinas de SOC. Leia as evidências, escolha a conduta e veja os indicadores
            e as técnicas MITRE ATT&amp;CK relacionadas.
          </p>
          <SocTriageSimulator scenarios={securityScenarios} />
        </section>
      </main>
    </>
  );
}
