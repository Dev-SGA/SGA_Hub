import { GameModelBrowser } from "@/components/GameModelBrowser";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function GameModelPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader eyebrow={t("page.team.eyebrow", lang)} title={t("label.team", lang)} description={t("page.team.desc", lang)} />
      <GameModelBrowser media={mediaIndex()} />
    </div>
  );
}
