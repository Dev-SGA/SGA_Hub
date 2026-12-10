"use client";

import { useMemo, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import type { TKey } from "@/lib/i18n";
import { GAME_MODEL, gmCount, gmMediaKey, type GMFolder, type GMItem } from "@/lib/gameModel";

type Sel = { folder: GMFolder; item: GMItem; parent?: GMItem };

const MOMENTS: { key: "defending" | "pressing" | "building" | "finalThird"; t: string }[] = [
  { key: "defending", t: "gm.defending" },
  { key: "pressing", t: "gm.pressing" },
  { key: "building", t: "gm.building" },
  { key: "finalThird", t: "gm.finalThird" },
];

const hay = (i: GMItem): string => [i.title, i.desc, ...(i.tags ?? []), ...(i.children ?? []).map(hay)].join(" ").toLowerCase();
const tagLabel = (tag: string) => tag.replace(/^(team|coach|season):/, "");

export function GameModelBrowser({ media }: { media: MediaIndex }) {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [sel, setSel] = useState<Sel>({ folder: GAME_MODEL[1], item: GAME_MODEL[1].groups[0].items[0] });
  const q = query.trim().toLowerCase();

  const visible = useMemo(
    () => GAME_MODEL.map((fo) => ({
      fo,
      groups: fo.groups.map((g) => ({ ...g, items: q ? g.items.filter((i) => hay(i).includes(q) || fo.title.toLowerCase().includes(q)) : g.items })).filter((g) => g.items.length),
    })).filter((x) => x.groups.length),
    [q],
  );

  const videos = (fo: GMFolder, it: GMItem) => collectMedia(media, gmMediaKey(fo.id, it.id));
  const totalVideos = (fo: GMFolder) => collectMedia(media, `gm/${fo.id}`).length;
  const setAll = (v: boolean) => setOpen(Object.fromEntries(GAME_MODEL.map((fo) => [fo.id, v])));

  const row = (fo: GMFolder, it: GMItem, parent?: GMItem) => {
    const n = videos(fo, it).length;
    const active = sel.item.id === it.id && sel.folder.id === fo.id;
    return (
      <button key={it.id} type="button" className={`gm-item ${active ? "active" : ""} ${parent ? "child" : ""}`} onClick={() => setSel({ folder: fo, item: it, parent })}>
        <strong>{it.title}</strong>
        {it.desc ? <span>{it.desc}</span> : null}
        <em className={n ? "has" : ""}><Icon name="play" size={11} /> {n}</em>
      </button>
    );
  };

  const vids = videos(sel.folder, sel.item);

  return (
    <div className="gm">
      <div className="gm-main">
        <div className="ind-toolbar">
          <label className="ind-search gm-search">
            <Icon name="search" size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("gm.search")} aria-label={t("gm.search")} />
          </label>
          <div className="gm-actions">
            <button type="button" className="ind-add" onClick={() => setAll(true)}>{t("ind.expand")}</button>
            <button type="button" className="ind-add" onClick={() => setAll(false)}>{t("ind.collapse")}</button>
          </div>
        </div>

        {visible.length === 0 ? <p className="lib-empty">{t("gm.none")}</p> : null}

        {visible.map(({ fo, groups }) => {
          const isOpen = q ? true : !!open[fo.id];
          return (
            <section key={fo.id} className={`gm-folder ${isOpen ? "open" : ""}`}>
              <button type="button" className="gm-head" aria-expanded={isOpen} onClick={() => setOpen((c) => ({ ...c, [fo.id]: !c[fo.id] }))}>
                <span className="gm-icon"><Icon name={fo.icon as IconName} size={18} /></span>
                <strong>{fo.title}</strong>
                <small>{gmCount(fo)} {t("gm.subjects")} · {totalVideos(fo)} {t("gm.videos")}</small>
                <span className="gm-chev"><Icon name="chevron" size={16} /></span>
              </button>
              {isOpen ? (
                <div className="gm-body">
                  <p className="gm-principle"><b>{t("gm.principle")}</b> {fo.principle}</p>
                  {groups.map((g, gi) => (
                    <div key={gi} className="gm-group">
                      {g.label ? <p className="gm-label">{g.label}</p> : null}
                      {g.items.map((it) => (
                        <div key={it.id}>
                          {row(fo, it)}
                          {it.children?.map((c) => row(fo, c, it))}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <aside className="gm-side">
        <div className="gm-panel">
          <p className="eyebrow">{sel.folder.title}{sel.parent ? ` · ${sel.parent.title}` : ""}</p>
          <h2>{sel.item.title}</h2>
          {sel.item.desc ? <p className="gm-desc">{sel.item.desc}</p> : null}
          {sel.item.tags?.length ? (
            <div className="gm-tags">{sel.item.tags.filter((x) => x !== "formation").map((x) => <span key={x}>{tagLabel(x)}</span>)}</div>
          ) : null}

          {sel.folder.id === "coaches" ? (
            <div className="gm-moments">
              {MOMENTS.map((m) => (
                <div key={m.key}>
                  <b>{t(m.t as TKey)}</b>
                  <p className={sel.item.moments?.[m.key] ? "" : "todo"}>{sel.item.moments?.[m.key] ?? t("gm.todo")}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="gm-videos">
            <MediaButton title={sel.item.title} items={vids} label={t("gm.watch")} />
            <small>{vids.length ? "" : t("gm.noVideos")}</small>
          </div>

          {sel.item.link ? (
            <a className="gm-read" href={sel.item.link.url} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={16} /> <span><b>{t("gm.further")}</b>{sel.item.link.label}</span>
            </a>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
