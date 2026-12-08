import { ChevronDown, ChevronUp, X } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { useServiceErrorToast } from "@/shared/hooks/useServiceErrorToast";
import { useI18n } from "@/shared/i18n/useI18n";
import {
  useChecklistProgress,
  useDismissChecklist,
  useOnboardingState,
} from "../services/onboardingApi";
import { ChecklistItem } from "./ChecklistItem";

const COLLAPSED_KEY = "onboardingChecklistCollapsed";

const ORDER = ["createNotebook", "addSource", "askQuestion", "generateArtifact"] as const;

function logOnboardingError(action: string, error: unknown) {
  console.error(`[onboarding] ${action}`, error);
}

export const ChecklistCard: React.FC = () => {
  const location = useLocation();
  const state = useOnboardingState();
  const progress = useChecklistProgress();
  const dismiss = useDismissChecklist();
  const { showError } = useServiceErrorToast();
  const { t } = useI18n();

  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage?.getItem?.(COLLAPSED_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage?.setItem?.(COLLAPSED_KEY, collapsed ? "1" : "0");
    } catch {
      // ignore storage errors (private mode, quota, missing API)
    }
  }, [collapsed]);

  if (!state || !progress) return null;
  if ("tourStatus" in state && state.tourStatus === "completed") return null;
  if ("checklistDismissed" in state && state.checklistDismissed) return null;

  const isHome = location.pathname === "/home";
  const isNotebook = location.pathname.startsWith("/notebook/");
  if (!isHome && !isNotebook) return null;

  const completed = ORDER.filter((k) => progress[k]).length;
  if (completed === ORDER.length) return null;

  const handleDismiss = () => {
    void dismiss({}).catch((error) => {
      logOnboardingError("failed to dismiss checklist", error);
      showError(error);
    });
  };

  return (
    <div className="fixed right-4 bottom-20 left-4 z-45 w-auto animate-in fade-in slide-in-from-bottom-2 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg duration-320 ease-out sm:bottom-4 sm:left-auto sm:w-72">
      <div className="flex items-center justify-between border-b border-border p-3">
        <span className="text-sm font-semibold">
          {t("onboarding.checklist.header", { completed, total: ORDER.length })}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={
              collapsed ? t("onboarding.checklist.expand") : t("onboarding.checklist.collapse")
            }
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? <ChevronUp /> : <ChevronDown />}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t("onboarding.checklist.dismiss")}
            onClick={handleDismiss}
          >
            <X />
          </Button>
        </div>
      </div>
      {!collapsed && (
        <ul className="p-3">
          {ORDER.map((id) => (
            <ChecklistItem
              key={id}
              label={t(`onboarding.step.${id}.label`)}
              hint={t(`onboarding.step.${id}.hint`)}
              done={progress[id]}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
