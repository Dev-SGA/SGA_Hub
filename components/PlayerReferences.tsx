"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import { L, type TKey } from "@/lib/i18n";
import { INDICATOR_POSITIONS, indicatorMediaKey } from "@/lib/indicators";
import { PLAYER_REFS, prMediaKey, type RefPlayer } from "@/lib/playerRefs";

const SECTIONS: { key: "overview" | "styleOfPlay" | "strengths" | "improve" | "lessons"; t: TKey }[] = [
  { key: "overview", t: "pr.overview" },
  { key: "styleOfPlay", t: "pr.styleOfPlay" },
  { key: "strengths", t: "pr.strengths" },
  { key: "improve", t: "pr.improve" },
  { key: "lessons", t: "pr.lessons" },
];

export function PlayerReferences({ media }: { media: MediaIndex }) {
  const { lang, t } = useLang();
  const [posKey, setPosKey] = useState(INDICATOR_POSITIONS[0].key);
  const position = INDICATOR_POSITIONS.find((p) => p.key === posKey) ?? INDICATOR_POSITIONS[0];
  const [style, setStyle] = useState<string>("all");
  const players = (PLAYER_REFS[posKey] ?? []).filter((p) => style === "all" || p.style === style);
  const [selId, setSelId] = useState<string | null>(null);
  const sel: RefPlayer | undefined = players.find((p) => p.id === selId) ?? players[0];
  const styleName = (k: string) => L(position.profiles.find((p) => p.key === k)?.name, lang) || k;

  const choose = (k: string) => { setPosKey(k); setStyle("all"); setSelId(null); };

  return (
    <div className="ind">
      <div className="ind-tabs" role="tablist" aria-label="Positions">
        {INDICATOR_POSITIONS.map((p) => (
          <button key={p.key} role="tab" aria-selected={p.key === posKey} className={p.key === posKey ? "active" : ""} onClick={() => choose(p.key)}>
            {L(p.name, lang)}
            <em>{(PLAYER_REFS[p.key] ?? []).length}</em>
          </button>
        ))}
      </div>
      <div className="ind-tabs ind-tabs-sub" role="tablist" aria-label={t("pr.style")}>
        <button role="tab" aria-selected={style === "all"} className={style === "all" ? "active" : ""} onClick={() => { setStyle("all"); setSelId(null); }}>{t("pr.all")}</button>
        {position.profiles.map((p) => (
          <button key={p.key} role="tab" aria-selected={style === p.key} className={style === p.key ? "active" : ""} onClick={() => { setStyle(p.key); setSelId(null); }}>
            {L(p.name, lang)}
          </button>
        ))}
      </div>
      <p className="ind-count">{t("pr.suggested")}</p>

      <div className="gm">
        <div className="gm-main">
          {players.map((p) => {
            const n = collectMedia(media, prMediaKey(posKey, p)).length;
            return (
              <button key={p.id} type="button" className={`gm-item ${sel?.id === p.id ? "active" : ""}`} onClick={() => setSelId(p.id)}>
                <span className="gm-icon"><Icon name="individual" size={16} /></span>
                <strong>{p.name}</strong>
                <span>{p.team} · {styleName(p.style)}</span>
                <em className={n ? "has" : ""}><Icon name="play" size={11} /> {n}</em>
              </button>
            );
          })}
        </div>
        {sel ? (
          <aside className="gm-side">
            <div className="gm-panel">
              <p className="eyebrow">{t("pr.card")} · {L(position.name, lang)}</p>
              <h2>{sel.name}</h2>
              <div className="gm-tags"><span>{sel.team}</span><span>{styleName(sel.style)}</span></div>
              {sel.bestAt?.length ? (
                <div className="pr-best">
                  <b>{t("pr.bestAt")}</b>
                  {sel.bestAt.map((b) => {
                    const ind = position.profiles.flatMap((pf) => pf.moments).find((m) => m.key === b.moment)?.indicators.find((i) => i.key === b.indicator)
                      ?? position.profiles.flatMap((pf) => pf.moments.flatMap((m) => m.indicators)).find((i) => i.key === b.indicator);
                    const label = ind ? L(ind.name, lang) : b.indicator;
                    return (
                      <div key={b.indicator} className="pr-best-row">
                        <span><strong>{label}</strong><small>{b.note}</small></span>
                        <MediaButton title={`${sel.name} · ${label}`} items={collectMedia(media, `${indicatorMediaKey(posKey, b.moment, b.indicator)}/ref/${sel.id}`)} />
                      </div>
                    );
                  })}
                </div>
              ) : null}
              <div className="pr-sections">
                {SECTIONS.map((s) => {
                  const v = sel.card?.[s.key];
                  return (
                    <div key={s.key}>
                      <b>{t(s.t)}</b>
                      {Array.isArray(v) && v.length ? <ul>{v.map((x) => <li key={x}>{x}</li>)}</ul> : typeof v === "string" && v ? <p>{v}</p> : <p className="todo">{t("pr.todo")}</p>}
                    </div>
                  );
                })}
              </div>
              <div className="gm-videos">
                <MediaButton title={sel.name} items={collectMedia(media, prMediaKey(posKey, sel))} label={t("gm.watch")} />
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
