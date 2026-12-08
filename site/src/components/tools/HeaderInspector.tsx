import { useId, useState, type FormEvent } from "react";
import type { CheckStatus } from "../../lib/security/header-score";
import type { HeadersCheckResponse, HeadersCheckSuccess } from "../../lib/security/headers-check-types";

const ENDPOINT = "/api/tools/headers-check";

const statusLabel: Record<CheckStatus, string> = { ok: "Adequado", fraco: "Fraco", ausente: "Ausente" };

type State =
  | { phase: "idle" }
  | { phase: "loading" }
  | { phase: "error"; message: string }
  | { phase: "done"; result: HeadersCheckSuccess };

function withScheme(value: string): string {
  const trimmed = value.trim();
  return /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function HeaderInspector() {
  const inputId = useId();
  const hintId = useId();
  const [url, setUrl] = useState("");
  const [state, setState] = useState<State>({ phase: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url.trim()) {
      setState({ phase: "error", message: "Informe o endereço de um site." });
      return;
    }
    setState({ phase: "loading" });
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: withScheme(url) }),
      });
      const data = (await response.json()) as HeadersCheckResponse;
      setState(data.ok ? { phase: "done", result: data } : { phase: "error", message: data.error });
    } catch {
      setState({ phase: "error", message: "Não foi possível falar com o serviço de análise. Tente de novo em instantes." });
    }
  }

  return (
    <div className="tool-panel">
      <form className="tool-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor={inputId}>Endereço do site</label>
        <div className="tool-form-row">
          <input
            id={inputId}
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            placeholder="https://exemplo.com.br"
            aria-describedby={hintId}
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
          <button className="cta tool-button" type="submit" disabled={state.phase === "loading"}>
            {state.phase === "loading" ? "Analisando…" : "Analisar cabeçalhos"}
          </button>
        </div>
        <p id={hintId} className="tool-hint">
          O servidor faz uma única requisição HEAD, sem guardar a URL. Endereços internos, privados e de metadados de
          nuvem são recusados.
        </p>
      </form>

      <div aria-live="polite" aria-busy={state.phase === "loading"}>
        {state.phase === "error" && <p className="tool-alert" role="alert">{state.message}</p>}
        {state.phase === "done" && <HeaderReport result={state.result} />}
      </div>
    </div>
  );
}

function HeaderReport({ result }: { result: HeadersCheckSuccess }) {
  return (
    <div className="tool-report">
      <div className="grade-summary">
        <p className={`grade grade-${result.grade.toLowerCase()}`} aria-label={`Nota ${result.grade}`}>
          {result.grade}
        </p>
        <div>
          <p className="grade-score">{result.score} de 100 pontos</p>
          <p className="tool-hint">
            {result.finalUrl} · HTTP {result.status}
            {result.redirects.length > 0 && ` · ${result.redirects.length} redirecionamento(s) validado(s)`}
          </p>
        </div>
      </div>

      <ul className="check-list" role="list">
        {result.checks.map((check) => (
          <li key={check.header} className="check-item">
            <div className="check-head">
              <h4>{check.header}</h4>
              <span className={`check-status status-${check.status}`}>
                {statusLabel[check.status]} · {check.points}/{check.max}
              </span>
            </div>
            <p>{check.finding}</p>
            {check.value && <code className="check-value">{check.value}</code>}
            {check.recommendation && (
              <p className="check-fix">
                <strong>Hardening:</strong> {check.recommendation}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
