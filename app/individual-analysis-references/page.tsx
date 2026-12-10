import { PageHeader } from "@/components/PageHeader";
import { PlayerReferences } from "@/components/PlayerReferences";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function IndividualAnalysisReferencesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader eyebrow={t("page.individual.eyebrow", lang)} title={t("label.individual", lang)} description={t("page.individual.desc", lang)} />
      <PlayerReferences media={mediaIndex()} />
    </div>
  );
}
