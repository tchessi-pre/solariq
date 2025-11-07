import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const PWAInstallPrompt = () => {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Fallback en dev: montrer le modal même si l’événement ne se déclenche pas
    // (bouton d’installation sera désactivé s’il n’y a pas d’événement)
    let fallbackTimer: number | undefined;
    if (import.meta.env.DEV) {
      fallbackTimer = window.setTimeout(() => {
        const isStandalone =
          window.matchMedia("(display-mode: standalone)").matches ||
          // iOS Safari
          (window.navigator as Navigator & { standalone?: boolean }).standalone;
        if (!isStandalone) {
          setShowPrompt(true);
        }
      }, 800);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-in slide-in-from-bottom-5">
      <Card className="shadow-glow border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">{t.pwa.install}</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={handleDismiss}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {t.pwa.installDesc}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleInstall} className="w-full" variant="hero" disabled={!deferredPrompt}>
            <Download className="mr-2 h-4 w-4" />
            {t.pwa.install}
          </Button>
          {!deferredPrompt && (
            <div className="mt-2 text-xs text-muted-foreground">
              Si le bouton est désactivé, utilisez le menu du navigateur:
              Chrome/Edge: menu ⋮ → « Installer l’application ». iOS: Partager → « Sur l’écran d’accueil ».
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PWAInstallPrompt;
