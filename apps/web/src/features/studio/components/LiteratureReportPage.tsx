import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useI18n } from "@/shared/i18n/useI18n";
/** Legacy full-page route — redirects into notebook split view (studio panel). */
export const LiteratureReportPage: React.FC = () => {
  const { t } = useI18n();
  const { id, reportId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id || !reportId) return;
    navigate(`/notebook/${id}?literatureReport=${reportId}`, { replace: true });
  }, [id, reportId, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-muted-foreground">{t("studio.lit.openingReport")}</div>
    </div>
  );
};
