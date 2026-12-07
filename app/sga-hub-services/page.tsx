import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

type Service = {
  title: string;
  icon: IconName;
  description: string;
  includes: string[];
  example?: { href: string; label: string };
  preview?:
    | { kind: "images"; images: { src: string; alt: string }[] }
    | { kind: "youtube"; id: string; title: string };
};

const services: Service[] = [
  {
    title: "Athlete Stats Dashboard",
    icon: "dashboards",
    description: "A personal dashboard with match-by-match statistics, video clips and season totals.",
    includes: ["Per-match and season view", "Linked video clips", "PDF export"],
    example: { href: "/dashboards", label: "See dashboard examples" },
  },
  {
    title: "Individual Performance Report",
    icon: "individual",
    description: "The SGA report that turns a match or period into clear strengths and development priorities.",
    includes: ["Key actions and decisions", "Evidence clips", "Development priorities"],
  },
  {
    title: "Position Indicator Evaluation",
    icon: "indicators",
    description: "Evaluation of the athlete against the SGA indicator bank for his position.",
    includes: ["Cognitive and motor reading", "Priority per sub-indicator", "Success rate per action"],
    example: { href: "/player-indicators-references", label: "See the indicator bank" },
  },
  {
    title: "Tactical IQ Program",
    icon: "iq",
    description: "Study guide with plays and questions to build tactical knowledge outside the pitch.",
    includes: ["Questions by game moment", "Explained answers", "Progress tracking"],
    example: { href: "/tactical-iq-test", label: "Try the study guide" },
  },
  {
    title: "Team Analysis",
    icon: "team",
    description: "Collective reading of a team: principles, phases of the game and opponent preparation.",
    includes: ["Phases of the game", "Opponent scouting", "Unit analysis"],
    example: { href: "/team-analysis-references", label: "See team references" },
  },
  {
    title: "Development Plan",
    icon: "achievements",
    description: "A personalized plan that follows the athlete from analysis to training and re-evaluation.",
    includes: ["Goals by priority", "Training focus", "Progress review"],
  },
];

const mediaServices: Service[] = [
  {
    title: "Player Profile",
    icon: "individual",
    description: "A multi-page profile of the athlete for clubs, colleges and scouts.",
    includes: ["Bio, position and key data", "Career path, honors and characteristics", "Highlights, media and contact"],
    preview: { kind: "images", images: [{ src: "/services/player-profile-claire-jones.jpg", alt: "Player Profile example — cover page" }] },
  },
  {
    title: "Game Cards",
    icon: "image",
    description: "Matchday graphics with the player, the fixture, date and venue.",
    includes: ["Single game or tournament schedule", "Club and opponent crests", "Story format for social media"],
    preview: {
      kind: "images",
      images: [
        { src: "/services/game-card-fc-cincinnati.jpg", alt: "Game card example — tournament schedule" },
        { src: "/services/game-card-pitt.jpg", alt: "Game card example — single game" },
      ],
    },
  },
  {
    title: "Highlights",
    icon: "play",
    description: "Edited videos of the athlete's best actions in a game or a season.",
    includes: ["Match or season highlights", "SGA editing and branding", "Formats for social and scouting"],
    preview: { kind: "youtube", id: "08iuW9U0qCU", title: "Camila Fadiga – Season Highlights 2025-2026" },
  },
  {
    title: "Quick Game Recaps",
    icon: "sessions",
    description: "A short recap after each game: result, key moments and the player's contribution.",
    includes: ["Fast turnaround after the match", "Key moments and numbers", "Short video or carousel format"],
  },
];

function ServiceRow({ s }: { s: Service }) {
  return (
    <details className="svc-item">
      <summary>
        <span className="svc-item-icon"><Icon name={s.icon} size={20} /></span>
        <span className="svc-item-text">
          <strong>{s.title}</strong>
          <small>{s.description}</small>
        </span>
        <span className="svc-chev"><Icon name="chevron" size={16} /></span>
      </summary>
      <div className="svc-item-body">
        <ul>{s.includes.map((i) => <li key={i}><Icon name="check" size={14} /> {i}</li>)}</ul>
        {s.preview?.kind === "images" ? (
          <div className="svc-previews">
            {s.preview.images.map((img) => (
              <a key={img.src} href={img.src} target="_blank" rel="noopener" className="svc-preview" title={img.alt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} loading="lazy" />
              </a>
            ))}
          </div>
        ) : s.preview?.kind === "youtube" ? (
          <div className="svc-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${s.preview.id}`}
              title={s.preview.title}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              loading="lazy"
            />
          </div>
        ) : null}
        {s.example ? (
          <Link href={s.example.href} className="button-card">{s.example.label} <Icon name="arrow" size={14} /></Link>
        ) : !s.preview ? (
          <span className="service-soon">Example coming soon</span>
        ) : null}
      </div>
    </details>
  );
}

function ServiceGroup({ eyebrow, title, icon, items, open }: { eyebrow: string; title: string; icon: IconName; items: Service[]; open?: boolean }) {
  return (
    <details className="svc-group" open={open}>
      <summary>
        <span className="feature-icon"><Icon name={icon} size={24} /></span>
        <span className="svc-group-text">
          <small className="eyebrow">{eyebrow}</small>
          <strong>{title}</strong>
        </span>
        <span className="svc-count">{items.length}</span>
        <span className="svc-chev"><Icon name="chevron" size={18} /></span>
      </summary>
      <div className="svc-list">
        {items.map((s) => <ServiceRow key={s.title} s={s} />)}
      </div>
    </details>
  );
}

export default async function SgaHubServicesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.services.eyebrow", lang)}
        title={t("label.services", lang)}
        description={t("page.services.desc", lang)}
        meta={`${services.length + mediaServices.length} ${t("page.services.count", lang)}`}
      />
      <div className="svc-groups">
        <ServiceGroup
          eyebrow={t("page.services.analysisEyebrow", lang)}
          title={t("page.services.analysisTitle", lang)}
          icon="indicators"
          items={services}
          open
        />
        <ServiceGroup
          eyebrow={t("page.services.mediaEyebrow", lang)}
          title={t("page.services.mediaTitle", lang)}
          icon="image"
          items={mediaServices}
          open
        />
      </div>
    </div>
  );
}
