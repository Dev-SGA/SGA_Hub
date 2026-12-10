"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import { L } from "@/lib/i18n";
import {
  INDICATOR_POSITIONS,
  countItems,
  countMoment,
  countProfile,
  differentialMediaKey,
  indicatorMediaKey,
  type Indicator,
} from "@/lib/indicators";
import { refsForIndicator } from "@/lib/playerRefs";

const matches = (ind: Indicator, q: string) => JSON.stringify(ind).toLowerCase().includes(q);

export function IndicatorBrowser({ media }: { media: MediaIndex }) {
  const { lang, t } = useLang();
  const [posKey, setPosKey] = useState(INDICATOR_POSITIONS[0].key);
  const position = INDICATOR_POSITIONS.find((p) => p.key === posKey) ?? INDICATOR_POSITIONS[0];
  const [profKey, setProfKey] = useState(position.profiles[0].key);
  const profile = position.profiles.find((p) => p.key === profKey) ?? position.profiles[0];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [showGuide, setShowGuide] = useState(false);
  const q = query.trim().toLowerCase();

  const choosePosition = (key: string) => {
    const next = INDICATOR_POSITIONS.find((p) => p.key === key)!;
    setPosKey(key);
    setProfKey(next.profiles[0].key);
    setOpen({});
  };

  const ids = useMemo(
    () => ["differential", ...profile.moments.flatMap((m) => [m.key, ...m.indicators.map((i) => `${m.key}/${i.key}`)])],
    [profile],
  );
  const setAll = (expand: boolean) => setOpen(Object.fromEntries(ids.map((id) => [id, expand])));
  const toggle = (id: string) => setOpen((c) => ({ ...c, [id]: !c[id] }));

  const total = countProfile(profile);
  const diffOpen = !!open.differential;

  return (
    <div className="ind">
      <div className="ind-tabs" role="tablist" aria-label="Positions">
        {INDICATOR_POSITIONS.map((p) => (
          <button key={p.key} role="tab" aria-selected={p.key === posKey} className={p.key === posKey ? "active" : ""} onClick={() => choosePosition(p.key)}>
            {L(p.name, lang)}
            <em>{p.uniqueCount}</em>
          </button>
        ))}
      </div>

      <div className="ind-tabs ind-tabs-sub" role="tablist" aria-label={t("ind.profile")}>
        {position.profiles.map((p) => (
          <button key={p.key} role="tab" aria-selected={p.key === profKey} className={p.key === profKey ? "active" : ""} onClick={() => { setProfKey(p.key); setOpen({}); }}>
            {t("ind.profile")}: {L(p.name, lang)}
            <em>{countProfile(p)}</em>
          </button>
        ))}
      </div>

      <div className="ind-toolbar">
        <div className="ind-search">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("ind.search")} aria-label={t("ind.search")} />
        </div>
        <div className="ind-tools">
          <button type="button" onClick={() => setAll(true)}>{t("ind.expand")}</button>
          <button type="button" onClick={() => setAll(false)}>{t("ind.collapse")}</button>
          <button type="button" onClick={() => setShowGuide((v) => !v)}>{showGuide ? t("ind.hide") : t("ind.how")}</button>
        </div>
      </div>

      {showGuide ? (
        <div className="ind-guide">
          <p>{t("ind.guide1")}</p>
          <p>{t("ind.guide2")}</p>
          <p>{t("ind.guide3")}</p>
        </div>
      ) : null}

      {lang === "es" ? <p className="ind-note">{t("ind.esPending")}</p> : null}

      <p className="ind-count">
        <strong>{total}</strong> {t("ind.subIndicators")} · {profile.moments.length} {t("ind.subMoments")}
        <span className="status-pill status-ready">{L(position.name, lang)} · {L(profile.name, lang)}</span>
        <span className="lib-hint">{position.uniqueCount} {t("ind.inPosition")}</span>
      </p>

      <div className="ind-tree">
        {position.differential.length && !q ? (
          <section className="ind-sm ind-sm-diff">
            <header>
              <button type="button" className="ind-head" onClick={() => toggle("differential")} aria-expanded={diffOpen}>
                <span className={`ind-chev ${diffOpen ? "open" : ""}`}><Icon name="chevron" size={16} /></span>
                <h3>{t("ind.differential")}</h3>
                <em>{position.differential.length} · {t("ind.differentialSub")}</em>
              </button>
            </header>
            {diffOpen ? (
              <div className="ind-body">
                <div className="ind-aspect">
                  <ul>
                    {position.differential.map((d, i) => (
                      <li key={d.en}>
                        <span>{L(d, lang)}</span>
                        <MediaButton title={L(d, lang)} items={collectMedia(media, differentialMediaKey(position.key, i))} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {profile.moments.map((sm) => {
          const visible = q ? sm.indicators.filter((i) => matches(i, q)) : sm.indicators;
          if (q && !visible.length) return null;
          const smOpen = q ? true : !!open[sm.key];
          return (
            <section key={sm.key} className="ind-sm">
              <header>
                <button type="button" className="ind-head" onClick={() => toggle(sm.key)} aria-expanded={smOpen}>
                  <span className={`ind-chev ${smOpen ? "open" : ""}`}><Icon name="chevron" size={16} /></span>
                  <h3>{L(sm.name, lang)}</h3>
                  <em>{sm.indicators.length} {t(sm.indicators.length === 1 ? "ind.indicator" : "ind.indicators")} · {countMoment(sm)} {t("ind.subIndicators")}</em>
                </button>
              </header>

              {smOpen ? (
                <div className="ind-body">
                  {visible.map((mc) => {
                    const id = `${sm.key}/${mc.key}`;
                    const mcOpen = q ? true : !!open[id];
                    const name = L(mc.name, lang);
                    return (
                      <article key={mc.key} className="ind-macro">
                        <header>
                          <button type="button" className="ind-head" onClick={() => toggle(id)} aria-expanded={mcOpen}>
                            <span className={`ind-chev ${mcOpen ? "open" : ""}`}><Icon name="chevron" size={15} /></span>
                            <h4>{name}</h4>
                            <em>{countItems(mc)}</em>
                          </button>
                          {refsForIndicator(position.key, sm.key, mc.key).map((r) => (
                            <span key={r.id} className="ind-ref" title={t("pr.bestAt")}><Icon name="individual" size={12} /> {r.name}</span>
                          ))}
                          <MediaButton title={name} items={collectMedia(media, indicatorMediaKey(position.key, sm.key, mc.key))} />
                        </header>

                        {mcOpen ? (
                          <div className="ind-aspects">
                            {mc.aspects.map((as) => (
                              <div key={as.key} className="ind-aspect">
                                <div className="ind-aspect-head">
                                  <span className={`dim dim-${as.dimension.en === "Cognitive" ? "cognitivo" : "motor"}`}>{L(as.dimension, lang)}</span>
                                  <strong>{L(as.name, lang)}</strong>
                                </div>
                                <ul>
                                  {as.items.map((mi) => {
                                    const label = L(mi, lang);
                                    const hit = q && (mi.en + " " + (mi.pt ?? "")).toLowerCase().includes(q);
                                    return (
                                      <li key={mi.en} className={hit ? "hit" : ""}>
                                        <span>{label}</span>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <p className="ind-note">{t("ind.note")}</p>
    </div>
  );
}
