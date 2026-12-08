import { type AuthFormInitialMode, AuthFormPanel } from "@/features/auth/components/AuthFormPanel";
import { Dialog, DialogContent, DialogTitle } from "@/shared/components/ui/dialog";
import { useI18n } from "@/shared/i18n/useI18n";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
  initialMode?: AuthFormInitialMode;
}

export function AuthModal({
  isOpen,
  onClose,
  onAuthenticated,
  initialMode = "signIn",
}: AuthModalProps) {
  const { t } = useI18n();
  const handleAuthenticated = () => {
    onAuthenticated();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent
        theme="light"
        aria-describedby={undefined}
        className="max-h-full overflow-y-auto sm:max-w-md"
      >
        <DialogTitle className="sr-only">{t("auth.modal.srTitle")}</DialogTitle>
        <AuthFormPanel
          key={initialMode}
          chrome="none"
          initialMode={initialMode}
          onAuthenticated={handleAuthenticated}
        />
      </DialogContent>
    </Dialog>
  );
}
