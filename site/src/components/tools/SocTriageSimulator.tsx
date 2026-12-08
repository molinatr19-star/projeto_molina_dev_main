import { useId, useState, type FormEvent } from "react";
import type { SecurityScenario } from "../../data/security-scenarios";

type Answer = { optionId: string; correct: boolean };

export function SocTriageSimulator({ scenarios }: { scenarios: readonly SecurityScenario[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const groupId = useId();

  const scenario = scenarios[index];
  if (!scenario) return null;

  const answer = answers[scenario.id];
  const finished = Object.keys(answers).length === scenarios.length;
  const hits = Object.values(answers).filter((a) => a.correct).length;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!scenario || !selected || answer) return;
    const option = scenario.options.find((o) => o.id === selected);
    if (!option) return;
    setAnswers((previous) => ({ ...previous, [scenario.id]: { optionId: option.id, correct: option.correct } }));
  }

  function goTo(next: number) {
    setIndex(next);
    setSelected(answers[scenarios[next]?.id ?? ""]?.optionId ?? null);
  }

  function restart() {
    setAnswers({});
    setSelected(null);
    setIndex(0);
  }

  const chosen = answer ? scenario.options.find((o) => o.id === answer.optionId) : undefined;

  return (
    <div className="tool-panel">
      <div className="sim-progress">
        <p>
          Caso {index + 1} de {scenarios.length} · {scenario.category} · Severidade {scenario.severity}
        </p>
        <p>
          Acertos: {hits}/{Object.keys(answers).length}
        </p>
      </div>

      <article aria-labelledby={`${groupId}-title`}>
        <h3 id={`${groupId}-title`}>{scenario.title}</h3>
        <p className="sim-briefing">{scenario.briefing}</p>

        {scenario.evidence.map((item) => (
          <figure className="evidence" key={item.label}>
            <figcaption>
              {item.label} <span>({item.kind})</span>
            </figcaption>
            <pre tabIndex={0}>{item.content}</pre>
          </figure>
        ))}

        <form onSubmit={handleSubmit}>
          <fieldset className="sim-options" disabled={Boolean(answer)}>
            <legend>{scenario.question}</legend>
            {scenario.options.map((option) => {
              const verdict = answer && (option.correct ? "is-correct" : option.id === answer.optionId ? "is-wrong" : "");
              return (
                <label key={option.id} className={`sim-option ${verdict ?? ""}`}>
                  <input
                    type="radio"
                    name={`${groupId}-${scenario.id}`}
                    value={option.id}
                    checked={selected === option.id}
                    onChange={() => setSelected(option.id)}
                  />
                  <span>{option.text}</span>
                </label>
              );
            })}
          </fieldset>
          {!answer && (
            <button className="cta tool-button" type="submit" disabled={!selected}>
              Confirmar triagem
            </button>
          )}
        </form>

        <div aria-live="polite">
          {answer && chosen && (
            <div className={`sim-feedback ${answer.correct ? "is-correct" : "is-wrong"}`}>
              <p>
                <strong>{answer.correct ? "Triagem correta." : "Triagem incorreta."}</strong> {chosen.feedback}
              </p>
              {!answer.correct && (
                <p>
                  <strong>Conduta esperada:</strong> {scenario.options.find((o) => o.correct)?.text}
                </p>
              )}
              <h4>Indicadores que sustentam a decisão</h4>
              <ul className="sim-indicators">
                {scenario.indicators.map((indicator) => (
                  <li key={indicator}>{indicator}</li>
                ))}
              </ul>
              <p className="tool-hint">
                MITRE ATT&amp;CK: {scenario.mitre.map((t) => `${t.id} (${t.name})`).join(" · ")}
              </p>
            </div>
          )}
        </div>
      </article>

      <div className="sim-nav">
        <button type="button" className="sim-link" onClick={() => goTo(index - 1)} disabled={index === 0}>
          Caso anterior
        </button>
        {finished ? (
          <button type="button" className="sim-link" onClick={restart}>
            Recomeçar ({hits}/{scenarios.length} acertos)
          </button>
        ) : (
          <button
            type="button"
            className="sim-link"
            onClick={() => goTo(index + 1)}
            disabled={index === scenarios.length - 1}
          >
            Próximo caso
          </button>
        )}
      </div>
    </div>
  );
}
