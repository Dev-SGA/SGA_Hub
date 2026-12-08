import { PageHeader } from "@/components/PageHeader";
import { ServicesHub } from "@/components/ServicesHub";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { ANALYSIS_SERVICES, MEDIA_SERVICES } from "@/lib/services";

export default async function SgaHubServicesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.services.eyebrow", lang)}
        title={t("label.services", lang)}
        description={t("page.services.desc", lang)}
        meta={`${ANALYSIS_SERVICES.length + MEDIA_SERVICES.length} ${t("page.services.count", lang)}`}
      />
      <ServicesHub />
    </div>
  );
}
