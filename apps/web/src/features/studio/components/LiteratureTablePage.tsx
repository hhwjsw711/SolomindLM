import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useI18n } from "@/shared/i18n/useI18n";
/** Legacy full-page route — redirects into notebook split view (studio panel). */
export const LiteratureTablePage: React.FC = () => {
  const { t } = useI18n();
  const { id, tableId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id || !tableId) return;
    navigate(`/notebook/${id}?literatureTable=${tableId}`, { replace: true });
  }, [id, tableId, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-muted-foreground">{t("studio.lit.openingTable")}</div>
    </div>
  );
};
