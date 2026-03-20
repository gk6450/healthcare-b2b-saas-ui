import type { ReactNode } from "react";
import { useNotificationInit } from "@/shared/hooks/useNotifications";

export function NotificationProvider({ children }: { children: ReactNode }) {
  useNotificationInit();
  return <>{children}</>;
}
