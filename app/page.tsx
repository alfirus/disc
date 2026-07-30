"use client";

import { useMemo, useState } from "react";
import {
  QUESTIONS,
  DISC_LABELS,
  TYPE_PROFILES,
  computeScores,
  dominantType,
  type DiscType,
} from "@/lib/disc";

type Stage = "intro" | "quiz" | "result";

const TYPE_COLORS: Record<DiscType, string> = {
  D: "var(--d)",
  I: "var(--i)",
  S: "var(--s)",
  C: "var(--c)",
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, DiscType>>({});

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canStart = name.trim().length > 0 && emailValid;

  const scores = useMemo(() => computeScores(answers), [answers]);
  const top = useMemo(() => dominantType(scores), [scores]);

  function startTest() {
    setStage("quiz");
    setCurrent(0);
    setAnswers({});
  }

  function choose(type: DiscType) {
    const q = QUESTIONS[current];
    const next = { ...answers, [q.id]: type };
    setAnswers(next);
    if (current + 1 < QUESTIONS.length) {
      setCurrent(current + 1);
    } else {
      setStage("result");
    }
  }

  // ---------- INTRO ----------
  if (stage === "intro") {
    return (
      <main className="container">
        <div className="card">
          <h1>DISC Personality Test</h1>
          <p className="subtitle">
            30 quick questions. Pick the option that best describes you. Your DISC profile and scores are
            shown at the end.
          </p>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            type="text"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="email">Your email</label>
          <input
            id="email"
            type="email"
            placeholder="jane@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-primary" disabled={!canStart} onClick={startTest}>
            Start the test
          </button>
        </div>
      </main>
    );
  }

  // ---------- QUIZ ----------
  if (stage === "quiz") {
    const q = QUESTIONS[current];
    const pct = Math.round((current / QUESTIONS.length) * 100);
    return (
      <main className="container">
        <div className="card">
          <div className="progress-label">
            Question {current + 1} of {QUESTIONS.length}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <h2>{q.prompt}</h2>
          {q.options.map((opt) => (
            <button
              key={opt.type}
              className={`option ${answers[q.id] === opt.type ? "selected" : ""}`}
              onClick={() => choose(opt.type)}
            >
              {opt.text}
            </button>
          ))}
          <div className="nav-row">
            <button
              className="btn-ghost"
              disabled={current === 0}
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            >
              ← Back
            </button>
            <span className="progress-label">Choose one to continue</span>
          </div>
        </div>
      </main>
    );
  }

  // ---------- RESULT ----------
  const profile = TYPE_PROFILES[top];
  const total = QUESTIONS.length;
  return (
    <main className="container">
      <div className="card">
        <p className="subtitle" style={{ marginBottom: 8 }}>
          {name}, your dominant style is
        </p>
        <span className="type-badge" style={{ background: TYPE_COLORS[top], color: "#0f172a" }}>
          {top} · {profile.title}
        </span>
        <h1>{profile.tagline}</h1>
        <p className="subtitle" style={{ marginTop: 12 }}>
          {profile.summary}
        </p>

        <div className="section-title">Your breakdown</div>
        {(Object.keys(DISC_LABELS) as DiscType[]).map((t) => {
          const val = scores[t];
          const width = Math.round((val / total) * 100);
          return (
            <div className="bar-row" key={t}>
              <div className="bar-tag" style={{ color: TYPE_COLORS[t] }}>
                {t} · {DISC_LABELS[t]}
              </div>
              <div className="bar-track">
                <div
                  className="bar-value"
                  style={{ width: `${Math.max(width, 8)}%`, background: TYPE_COLORS[t] }}
                >
                  {val}
                </div>
              </div>
            </div>
          );
        })}

        <div className="section-title">Strengths</div>
        <div className="chip-list">
          {profile.strengths.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>

        <div className="section-title">Watch-outs</div>
        <div className="chip-list">
          {profile.watchOuts.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>

        <div className="section-title">Your totals</div>
        <div className="totals-grid">
          {(Object.keys(DISC_LABELS) as DiscType[]).map((t) => (
            <div className="total-card" key={t} style={{ borderColor: TYPE_COLORS[t] }}>
              <div className="total-num" style={{ color: TYPE_COLORS[t] }}>
                {scores[t]}
              </div>
              <div className="total-label">
                Total {t}
                <br />
                <span>{DISC_LABELS[t]}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setStage("intro")}>
          Take it again
        </button>
      </div>
    </main>
  );
}
