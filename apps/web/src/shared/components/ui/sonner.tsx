import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useTheme } from "@/shared/contexts/useTheme";
import { useI18n } from "@/shared/i18n/useI18n";
import { cn } from "@/shared/utils/cn";

function Toaster({ className, ...props }: ToasterProps) {
  const { theme } = useTheme();
  const { t } = useI18n();
  return (
    <Sonner
      theme={theme}
      containerAriaLabel={t("common.notifications")}
      className={cn("toaster group", className)}
      closeButton
      mobileOffset={{ bottom: "calc(16px + env(safe-area-inset-bottom))" }}
      icons={{
        success: <CircleCheckIcon className="size-4 text-success" />,
        info: <InfoIcon className="size-4 text-muted-foreground" />,
        warning: <TriangleAlertIcon className="size-4 text-warning" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin text-muted-foreground" />,
      }}
      {...props}
    />
  );
}

export { Toaster };
