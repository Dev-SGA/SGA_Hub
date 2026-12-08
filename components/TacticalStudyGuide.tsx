"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import { useLocalStorage } from "@/components/useLocalStorage";
import { LEVELS, LEVEL_TR, MOMENTS, MOMENT_TR, POSITION_TR, iqMediaKey, questionsForLevel, type Moment } from "@/lib/tactical";

type HistoryEntry = { level: number; correct: number; total: number; at: string };

export function TacticalStudyGuide({ media }: { media: MediaIndex }) {
  const { lang, t } = useLang();
  const [level, setLevel] = useState(1);
  const [filter, setFilter] = useState<Moment | "All">("All");
  const [justSaved, setJustSaved] = useState<HistoryEntry | null>(null);
  const { value: answers, update } = useLocalStorage<Record<string, number>>("sga-tiq-answers-v2", {});
  const { value: history, update: updateHistory } = useLocalStorage<HistoryEntry[]>("sga-tiq-history-v1", []);

  const levelQuestions = questionsForLevel(level);
  const visible = levelQuestions.filter((q) => filter === "All" || q.moment === filter);
  const answered = levelQuestions.filter((q) => answers[q.id] !== undefined);
  const correct = answered.filter((q) => answers[q.id] === q.answer).length;
  const allAnswered = answered.length === levelQuestions.length;
  const info = LEVELS.find((l) => l.level === level)!;
  const doneLevels = new Set(history.map((h) => h.level));

  const clearLevel = () =>
    update((a) => Object.fromEntries(Object.entries(a).filter(([id]) => !levelQuestions.some((q) => q.id === id))));

  const completeLevel = () => {
    if (!allAnswered) return;
    const entry: HistoryEntry = { level, correct, total: levelQuestions.length, at: new Date().toISOString() };
    updateHistory((h) => [entry, ...h]);
    clearLevel();
    setJustSaved(entry);
  };

  const chooseLevel = (n: number) => {
    setLevel(n);
    setFilter("All");
    setJustSaved(null);
  };

  const tr = (en: string, map?: { pt: string; es: string }) => (lang === "en" || !map ? en : map[lang]);
  const mName = (m: Moment) => tr(m, MOMENT_TR[m]?.name);
  const lvlName = (n: number) => tr(LEVELS.find((l) => l.level === n)!.name, LEVEL_TR[n]?.name);
  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(lang === "pt" ? "pt-BR" : lang === "es" ? "es" : "en-US", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="tiq">
      <div className="ind-tabs" role="tablist" aria-label={t("iq.level")}>
        {LEVELS.map((l) => (
          <button key={l.level} role="tab" aria-selected={l.level === level} className={l.level === level ? "active" : ""} onClick={() => chooseLevel(l.level)}>
            {t("iq.level")} {l.level} · {lvlName(l.level)}
            {doneLevels.has(l.level) ? <Icon name="check" size={14} /> : null}
          </button>
        ))}
      </div>

      <p className="ind-count">
        <strong>{t("iq.level")} {level}</strong> {tr(info.focus, LEVEL_TR[level]?.focus)}
      </p>

      <section className="tiq-concepts">
        {MOMENTS.map((m) => (
          <button key={m.name} type="button" className={`tiq-concept ${filter === m.name ? "active" : ""}`} onClick={() => setFilter(filter === m.name ? "All" : m.name)}>
            <h3>{mName(m.name)}</h3>
            <p>{tr(m.summary, MOMENT_TR[m.name].summary)}</p>
            <ul>{m.keys.map((k, i) => <li key={k}>{tr(k, MOMENT_TR[m.name].keys[i])}</li>)}</ul>
          </button>
        ))}
      </section>

      <div className="tiq-bar">
        <div className="ind-tabs">
          {(["All", ...MOMENTS.map((m) => m.name)] as const).map((name) => (
            <button key={name} className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name === "All" ? t("iq.all") : mName(name)}</button>
          ))}
        </div>
        <div className="tiq-score">
          <strong>{correct}/{answered.length}</strong> {t("iq.correct")} · {answered.length}/{levelQuestions.length} {t("iq.answered")}
          <button type="button" className={`tiq-complete ${allAnswered ? "ready" : ""}`} onClick={completeLevel} disabled={!allAnswered} title={allAnswered ? "" : t("iq.completeHint")}>
            <Icon name="check" size={14} /> {t("iq.complete")}
          </button>
          <button type="button" onClick={clearLevel}><Icon name="reset" size={14} /> {t("iq.restart")}</button>
        </div>
      </div>

      {justSaved ? (
        <p className="tiq-explain right">
          <strong>{t("iq.saved")}</strong> {t("iq.level")} {justSaved.level} — {justSaved.correct}/{justSaved.total} · {fmt(justSaved.at)}
        </p>
      ) : !allAnswered ? null : (
        <p className="ind-note">{t("iq.completeHint")}</p>
      )}

      <div className="tiq-list">
        {visible.map((q) => {
          const chosen = answers[q.id];
          const done = chosen !== undefined;
          return (
            <article key={q.id} className="tiq-card">
              <header>
                <span className="status-pill status-ready">{mName(q.moment)}</span>
                <span className="tiq-pos">{tr(q.position, POSITION_TR[q.position])}</span>
              </header>
              <h3>{q.title}</h3>
              <div className="tiq-clip">
                <span><Icon name="sessions" size={22} /> {t("iq.clip")}</span>
                <MediaButton title={q.title} items={collectMedia(media, iqMediaKey(q.id))} />
              </div>
              <p className="tiq-situation">{q.situation}</p>
              <p className="tiq-question">{q.question}</p>
              <div className="tiq-options">
                {q.options.map((opt, i) => {
                  const state = !done ? "" : i === q.answer ? "right" : i === chosen ? "wrong" : "dim";
                  return (
                    <button key={opt} type="button" disabled={done} className={`tiq-option ${state}`} onClick={() => update((a) => ({ ...a, [q.id]: i }))}>
                      <span>{String.fromCharCode(65 + i)}</span>{opt}
                    </button>
                  );
                })}
              </div>
              {done ? (
                <p className={`tiq-explain ${chosen === q.answer ? "right" : "wrong"}`}>
                  <strong>{chosen === q.answer ? t("iq.right") : t("iq.wrong")}</strong> {q.explanation}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("iq.historyEyebrow")}</p>
          <h2>{t("iq.history")}</h2>
        </div>
        {history.length === 0 ? (
          <p className="lib-empty">{t("iq.noHistory")}</p>
        ) : (
          <div className="tiq-history">
            <table>
              <thead>
                <tr><th>{t("iq.colLevel")}</th><th>{t("iq.colResult")}</th><th>{t("iq.colDate")}</th></tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.at}>
                    <td>{t("iq.level")} {h.level} · {lvlName(h.level)}</td>
                    <td><strong>{h.correct}/{h.total}</strong> ({Math.round((h.correct / h.total) * 100)}%)</td>
                    <td>{fmt(h.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="ind-note">{t("iq.note")}</p>
    </div>
  );
}
