

import { WifiOff, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { useLanguage } from "../hooks/useLanguage";
import { Alert, AlertDescription } from "./ui/alert";

const OfflineIndicator = () => {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const [showAlert, setShowAlert] = useState(!isOnline);
  const [justCameOnline, setJustCameOnline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setShowAlert(true);
      setJustCameOnline(false);
    } else if (showAlert) {
      // User just came back online
      setJustCameOnline(true);
      setTimeout(() => {
        setShowAlert(false);
        setJustCameOnline(false);
      }, 3000);
    }
  }, [isOnline, showAlert]);

  if (!showAlert) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 animate-in slide-in-from-top-5">
      <Alert
        variant={justCameOnline ? "default" : "destructive"}
        className={justCameOnline ? "border-primary bg-primary/10" : ""}
      >
        {justCameOnline ? (
          <Wifi className="h-4 w-4 text-primary" />
        ) : (
          <WifiOff className="h-4 w-4" />
        )}
        <AlertDescription>
          {justCameOnline
            ? t.pwa.onlineAlert
            : t.pwa.offlineAlert}
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default OfflineIndicator;
