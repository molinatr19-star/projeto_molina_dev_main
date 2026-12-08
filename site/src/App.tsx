import { practice, projects, proposalUrl } from "./content";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 16 16">
      <path
        d={diagonal ? "M4 12 12 4M5 4h7v7" : "M8 3v10m-4-4 4 4 4-4"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className="site-header">
        <div className="page-width header-layout">
          <a className="wordmark" href="#apresentacao">Molina<span aria-hidden="true">.</span></a>
          <nav aria-label="Seções do site">
            <ul className="nav-list flex flex-wrap">
              <li><a href="#atuacao">Atuação</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="/ferramentas">Ferramentas</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section id="apresentacao" aria-labelledby="titulo-apresentacao" className="hero page-width">
          <h1 id="titulo-apresentacao">Dados, automação e IA para resolver problemas de operação</h1>
          <p>
            Sou Molina, analista de dados, desenvolvedor e arquiteto de soluções com IA.
            Desenvolvo aplicações web, painéis e automações para ajudar equipes a organizar
            informações, acompanhar a operação e reduzir tarefas manuais.
          </p>
          <a className="cta" href="#contato">
            Converse sobre seu projeto <Arrow />
          </a>
        </section>

        <section id="atuacao" aria-labelledby="titulo-atuacao" className="practice">
          <div className="page-width section-space">
            <h2 id="titulo-atuacao">Atuação em dados, IA e automação</h2>
            <ul className="practice-list grid" role="list">
              {practice.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projetos" aria-labelledby="titulo-projetos" className="page-width section-space">
          <h2 id="titulo-projetos">Projetos em destaque</h2>
          <p className="section-intro">Exemplos de como dados, automação e engenharia podem resolver problemas de operação.</p>
          <ul className="project-list" role="list">
            {projects.map(({ title, category, description }) => (
              <li className="project grid" key={title}>
                <div>
                  <h3>{title}</h3>
                  <p className="project-label">{category} · Exemplo ilustrativo</p>
                </div>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contato" aria-labelledby="titulo-contato" tabIndex={-1} className="contact page-width">
          <div className="contact-panel">
            <h2 id="titulo-contato">Vamos conversar sobre seu projeto?</h2>
            <p>
              Se você precisa desenvolver uma aplicação web, automatizar um processo ou estruturar
              uma solução de dados ou IA, conte o que está tentando resolver. Na primeira conversa,
              podemos discutir o contexto, o resultado esperado e os próximos passos.
            </p>
            {proposalUrl && (
              <a className="cta" href={proposalUrl}>Solicitar proposta <Arrow diagonal /></a>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
