import { useEffect, useMemo, useState } from "react";
import AppNavbar from "../components/Navbar";
import "./Quiz.css";

export default function Quiz() {
  const [questions, setQuestions] = useState(null);
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [result, setResult] = useState(null);

  const accountId = useMemo(() => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return 0;
      const u = JSON.parse(raw);
      return Number(u?.id) || 0;
    } catch {
      return 0;
    }
  }, []);

  async function loadSession() {
    setLoading(true);
    setErr("");
    setResult(null);
    setSelected({});
    try {
      const res = await fetch("http://localhost:8080/quiz/session?count=8");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setQuestions(data.questions || []);
    } catch (e) {
      setErr("Failed to load quiz questions.");
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSession();
  }, []);

  function pick(qid, option) {
    setSelected((prev) => ({ ...prev, [qid]: option }));
  }

  const answeredCount = useMemo(() => Object.keys(selected).length, [selected]);
  const totalCount = questions?.length ?? 0;

  async function submit() {
    setErr("");
    setResult(null);
    try {
      const payload = {
        accountId: accountId,
        responses: (questions ?? [])
          .filter((q) => selected[q.qid] !== undefined)
          .map((q) => ({ qid: q.qid, selected: selected[q.qid] }))
      };

      const res = await fetch("http://localhost:8080/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setErr("Failed to submit quiz.");
    }
  }

  return (
    <div className="champions2-page body-home quiz-page">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container champions2-main quiz-main">
        <div className="quiz-header">
          <h1 className="cH1">Champion Quiz</h1>
        </div>

        {loading && <p style={{ color: "white" }}>Loading...</p>}
        {!loading && err && <p style={{ color: "white" }}>{err}</p>}

        {!loading && !err && !result && (
          <>
            <div className="quiz-progress">
              <div className="info-box quiz-progress-box">
                Answered {answeredCount} / {totalCount}
              </div>
            </div>

            {(questions ?? []).map((q, idx) => (
              <div className="quiz-card" key={q.qid}>
                <div className="quiz-card-top">
                  <div className="quiz-num">Q{idx + 1}</div>
                  <div className="quiz-meta">
                    <div className="quiz-champ">{q.championName}</div>
                    {/* <div className="quiz-key">{q.championKey}</div> */}
                  </div>
                </div>

                <div className="champion-description quiz-prompt">
                  <p>{q.prompt}</p>
                </div>

                <div className="quiz-options">
                  {q.options.map((opt) => (
                    <label className="quiz-option" key={opt}>
                      <input
                        type="radio"
                        name={`q-${q.qid}`}
                        checked={selected[q.qid] === opt}
                        onChange={() => pick(q.qid, opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="quiz-actions">
              <button
                className="quiz-btn"
                type="button"
                onClick={submit}
                disabled={totalCount === 0}
              >
                Submit Quiz
              </button>

              <button className="quiz-btn secondary" type="button" onClick={loadSession}>
                New Quiz
              </button>
            </div>
          </>
        )}

        {!loading && !err && result && (
          <div className="quiz-results">
            <div className="info-box">
              <h2 className="quiz-results-title">Results</h2>
              <p>
                Score: <strong>{result.score}</strong> / <strong>{result.total}</strong>
              </p>
              <p>Account ID: {result.accountId}</p>
            </div>

            <div className="quiz-results-grid">
              <div className="quiz-results-col">
                <div className="info-box">
                  <h3>Correct</h3>
                  {(result.correct ?? []).map((x) => (
                    <div className="quiz-result-item" key={`c-${x.qid}`}>
                      <div className="quiz-result-q">{x.prompt}</div>
                      <div className="quiz-result-a">
                        Your answer: <strong>{x.selected}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="quiz-results-col">
                <div className="info-box">
                  <h3>Incorrect</h3>
                  {(result.incorrect ?? []).map((x) => (
                    <div className="quiz-result-item" key={`i-${x.qid}`}>
                      <div className="quiz-result-q">{x.prompt}</div>
                      <div className="quiz-result-a">
                        Your answer: <strong>{x.selected ?? "(no answer)"}</strong>
                        <br />
                        Correct answer: <strong>{x.answer}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="quiz-actions">
              <button className="quiz-btn" type="button" onClick={loadSession}>
                Take Another Quiz
              </button>
            </div>
          </div>
        )}

        <div className="divbreak"></div>
      </main>
    </div>
  );
}