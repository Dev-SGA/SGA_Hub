import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ACHIEVEMENT_PHOTOS } from "@/lib/achievements";
import { NAV_ITEMS, navKey, type NavKey } from "@/lib/navigation";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

const sections = NAV_ITEMS.filter((item) => item.href !== "/");
const FEATURED: NavKey[] = ["reports", "concepts", "indicators"];
const featured = FEATURED.map((k) => sections.find((item) => item.key === k)!);
const others = sections.filter((item) => !FEATURED.includes(item.key));
const fan = ACHIEVEMENT_PHOTOS.slice(0, 5);

export default async function HomePage() {
  const lang = await getLang();
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">{t("home.eyebrow", lang)}</p>
          <h1>{t("home.title1", lang)}<br />{t("home.title2", lang)}</h1>
          <p className="hero-lede">{t("home.lede", lang)}</p>
          <div className="hero-actions">
            <Link href="/sga-hub-services" className="button-primary">{t("nav.services", lang)} <Icon name="arrow" size={16} /></Link>
            <Link href="/sga-player-achievements" className="button-secondary">{t("home.achievementsBtn", lang)}</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-fan">
            {fan.map((card, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={card.src} src={card.src} alt="" className="hero-card" style={{ ["--i" as string]: i - (fan.length - 1) / 2 }} />
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-vertical-white.png" alt="" className="hero-logo" />
        </div>
      </section>


      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("home.highlights", lang)}</p>
          <h2>{t("home.start", lang)}</h2>
        </div>
        <div className="feature-grid">
          {featured.map((item) => (
            <Link href={item.href} className="feature-card" key={item.href}>
              <span className="feature-icon"><Icon name={item.icon} size={28} /></span>
              <h3>{t(navKey(item, "label"), lang)}</h3>
              <p>{t(navKey(item, "desc"), lang)}</p>
              <span className="feature-cta">{t(navKey(item, "cta"), lang)} <Icon name="arrow" size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("home.else", lang)}</p>
          <h2>{t("home.more", lang)}</h2>
        </div>
        <div className="menu-card-grid">
          {others.map((item) => (
            <Link href={item.href} className="menu-card" key={item.href}>
              <span className="menu-card-icon"><Icon name={item.icon} size={22} /></span>
              <span className="menu-card-content">
                <strong>{t(navKey(item, "label"), lang)}</strong>
                <small>{t(navKey(item, "desc"), lang)}</small>
              </span>
              <Icon name="chevron" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
