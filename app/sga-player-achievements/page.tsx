import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ACHIEVEMENT_PHOTOS, LEVELS } from "@/lib/achievements";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

export default async function SgaPlayerAchievementsPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.achievements.eyebrow", lang)}
        title={t("label.achievements", lang)}
        description={t("page.achievements.desc", lang)}
        meta={`${new Set(ACHIEVEMENT_PHOTOS.map((p) => p.name)).size} ${t("page.achievements.count", lang)}`}
      />
      {LEVELS.map((level) => {
        const photos = ACHIEVEMENT_PHOTOS.filter((p) => p.level === level.key);
        return (
          <section key={level.key} className="section-block ach-section">
            <div className="section-heading">
              <p className="eyebrow">{t("page.achievements.reached", lang)}</p>
              <h2>{t(`page.achievements.${level.key}`, lang)} ({photos.length})</h2>
            </div>
            {photos.length ? (
              <div className="ach-grid">
                {photos.map((photo) => (
                  <figure key={photo.src} className="ach-card">
                    <a href={photo.src} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photo.src} alt={photo.alt} className="ach-photo" loading="lazy" style={photo.focus ? { objectPosition: photo.focus } : undefined} />
                    </a>
                    <figcaption>
                      <strong>{photo.name}</strong>
                      <small>{photo.caption}</small>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="ach-empty">
                <Icon name="image" size={28} />
                <p>{t("page.achievements.empty", lang)}</p>
                <small>Add photos to <code>public/athletes</code> and list them in <code>lib/achievements.ts</code>.</small>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
