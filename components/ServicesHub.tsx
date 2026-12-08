"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { ANALYSIS_SERVICES, MEDIA_SERVICES, type Service } from "@/lib/services";

type GroupKey = "analysis" | "media";

const GROUPS: { key: GroupKey; icon: IconName; eyebrow: string; title: string; services: Service[] }[] = [
  { key: "analysis", icon: "indicators", eyebrow: "page.services.analysisEyebrow", title: "page.services.analysisTitle", services: ANALYSIS_SERVICES },
  { key: "media", icon: "image", eyebrow: "page.services.mediaEyebrow", title: "page.services.mediaTitle", services: MEDIA_SERVICES },
];

export function ServicesHub() {
  const { t } = useLang();
  const [active, setActive] = useState<GroupKey>("analysis");
  const [open, setOpen] = useState<Service | null>(null);
  const group = GROUPS.find((g) => g.key === active)!;

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#media") setActive("media");
  }, []);

  return (
    <>
      <div className="svc-switch">
        {GROUPS.map((g) => {
          const thumbs = g.services.map((s) => s.thumb).filter(Boolean).slice(0, 3) as string[];
          return (
            <button
              key={g.key}
              type="button"
              className={`svc-switch-btn ${active === g.key ? "active" : ""}`}
              onClick={() => { setActive(g.key); history.replaceState(null, "", g.key === "media" ? "#media" : "#analysis"); }}
              aria-pressed={active === g.key}
            >
              <span className="svc-switch-text">
                <small className="eyebrow">{t(g.eyebrow as never)}</small>
                <strong>{t(g.title as never)}</strong>
                <em>{g.services.length} {t("page.services.count")}</em>
              </span>
              <span className="svc-switch-thumbs" aria-hidden="true">
                {thumbs.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" style={{ ["--i" as string]: i }} />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <section className="svc-tiles">
        {group.services.map((s) => {
          const hasExample = !!(s.preview || s.example);
          return (
            <article key={s.title} className="svc-tile">
              <button type="button" className="svc-tile-media" onClick={() => s.preview && setOpen(s)} disabled={!s.preview} aria-label={s.title}>
                {s.thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.thumb} alt="" loading="lazy" />
                ) : (
                  <span className="svc-tile-placeholder"><Icon name={s.icon} size={44} /></span>
                )}
                {s.preview?.kind === "youtube" ? <span className="svc-play"><Icon name="play" size={26} /></span> : null}
              </button>
              <div className="svc-tile-body">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul>{s.includes.map((i) => <li key={i}><Icon name="check" size={13} /> {i}</li>)}</ul>
                {s.preview ? (
                  <button type="button" className="svc-link" onClick={() => setOpen(s)}>
                    {s.preview.kind === "youtube" ? "Watch example" : "See example"} <Icon name="chevron" size={13} />
                  </button>
                ) : s.example ? (
                  <Link href={s.example.href} className="svc-link">{s.example.label} <Icon name="chevron" size={13} /></Link>
                ) : null}
                {!hasExample ? <span className="service-soon">Example coming soon</span> : null}
              </div>
            </article>
          );
        })}
      </section>

      {open ? <ExampleDialog service={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}

function ExampleDialog({ service, onClose }: { service: Service; onClose: () => void }) {
  const { t } = useLang();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const p = service.preview!;
  return (
    <div className="media-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={service.title}>
      <div className="media-dialog" onClick={(e) => e.stopPropagation()}>
        <header>
          <div>
            <p className="eyebrow">{t("label.services")}</p>
            <h3>{service.title}</h3>
          </div>
          <button type="button" className="ind-btn" onClick={onClose} aria-label={t("media.close")}><Icon name="close" size={16} /></button>
        </header>
        {p.kind === "youtube" ? (
          <div className="svc-video svc-video-wide">
            <iframe src={`https://www.youtube-nocookie.com/embed/${p.id}?autoplay=1`} title={p.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
          </div>
        ) : (
          <div className="svc-dialog-images">
            {p.images.map((img) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={img.src} src={img.src} alt={img.alt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
