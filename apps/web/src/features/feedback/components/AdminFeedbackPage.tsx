import type { toAdminFeedbackRow } from "@convex/_model/feedback";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";
import { useAllFeedback, useCreateGithubIssue, useIsFeedbackAdmin } from "../services/feedbackApi";

/** Kept in lockstep with the server shaper so the row shape can't drift. */
type AdminFeedbackRow = ReturnType<typeof toAdminFeedbackRow>;

export function AdminFeedbackPage() {
  const { t } = useI18n();
  const isAdmin = useIsFeedbackAdmin(); // boolean | undefined (undefined while loading)
  // Only subscribe once we know the caller is an admin — listAll throws for
  // everyone else, and useQuery would re-throw that during render before the
  // redirect below can run.
  const rows = useAllFeedback(isAdmin === true);
  const createIssue = useCreateGithubIssue();
  const toast = useToast();
  const [busyId, setBusyId] = useState<string | null>(null);

  if (isAdmin === undefined) {
    return <main className="p-6 text-sm text-muted-foreground">{t("admin.feedback.loading")}</main>;
  }
  if (!isAdmin) return <Navigate to="/home" replace />;

  const onCreateIssue = async (id: string) => {
    setBusyId(id);
    try {
      const { url } = await createIssue(id);
      toast.success(t("admin.feedback.issueCreated"), {
        action: {
          label: t("admin.feedback.openLink"),
          onClick: () => window.open(url, "_blank", "noopener,noreferrer"),
        },
      });
    } catch (e) {
      toast.error(getUserFacingErrorMessage(e, t("admin.feedback.createFailed")));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 overflow-auto p-6">
      <h1 className="mb-4 text-xl font-display font-bold">{t("admin.feedback.title")}</h1>
      {rows === undefined ? (
        <p className="text-sm text-muted-foreground">{t("admin.feedback.loading")}</p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("admin.feedback.empty")}</p>
      ) : (
        <Card variant="flush">
          <ul className="divide-y divide-border/60">
            {(rows as AdminFeedbackRow[]).map((r) => (
              <li key={r.id} className="flex items-center gap-3 p-3 text-sm">
                <span
                  className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                    r.type === "bug"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {r.type === "bug" ? t("admin.feedback.typeBug") : t("admin.feedback.typeIdea")}
                </span>
                <span className="flex-1 truncate" title={r.body}>
                  {r.body.split("\n")[0]}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {r.planTier === "pro"
                    ? t("admin.feedback.planPro")
                    : r.planTier === "free"
                      ? t("admin.feedback.planFree")
                      : r.planTier}{" "}
                  ·{" "}
                  {r.surface === "web"
                    ? t("admin.feedback.surfaceWeb")
                    : r.surface === "mobile"
                      ? t("admin.feedback.surfaceMobile")
                      : r.surface}
                </span>
                {r.githubIssueNumber ? (
                  <a
                    href={r.githubIssueUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-xs text-primary hover:underline"
                  >
                    #{r.githubIssueNumber}
                  </a>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    disabled={busyId === r.id}
                    onClick={() => onCreateIssue(r.id)}
                    className="shrink-0"
                  >
                    {busyId === r.id ? t("admin.feedback.creating") : t("admin.feedback.openIssue")}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </main>
  );
}
