import { ConceptJourney } from "@/components/ConceptJourney";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";
import { CONCEPT_EXTRAS } from "@/lib/conceptExtras";

export default async function GeneralConceptsPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.concepts.eyebrow", lang)}
        title={t("label.concepts", lang)}
        description={t("page.concepts.desc", lang)}
        meta={t("page.concepts.meta", lang)}
      />
      <ConceptJourney media={mediaIndex()} />
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("gc.extraEyebrow", lang)}</p>
          <h2>{t("gc.extraTitle", lang)}</h2>
        </div>
        <div className="gc-extra">
          {CONCEPT_EXTRAS.map((topic) => (
            <details key={topic.id} className="gm-folder gc-topic">
              <summary className="gm-head"><strong>{topic.title}</strong><small>{topic.items.length}</small></summary>
              <div className="gm-body">
                <p className="gm-principle">{topic.intro}</p>
                <div className="gc-items">
                  {topic.items.map((it) => (
                    <div key={it.id} className="gc-item"><b>{it.title}</b><p>{it.text}</p></div>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
