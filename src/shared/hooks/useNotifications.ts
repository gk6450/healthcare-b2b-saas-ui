import { useEffect, useCallback } from "react";
import { useNotificationStore } from "@/shared/stores/notificationStore";
import { fetchNotifications } from "@/shared/services/mockApi";
import {
  requestNotificationPermission,
  registerServiceWorker,
  sendAppointmentReminder,
} from "@/shared/services/notifications";
import type { AppNotification } from "@/shared/types/notification";

export function useNotificationInit() {
  const { setNotifications, addNotification } = useNotificationStore();

  useEffect(() => {
    fetchNotifications().then(setNotifications);
    requestNotificationPermission();
    registerServiceWorker();

    const timer = setTimeout(() => {
      sendAppointmentReminder("Sarah Johnson", "10:30 AM");
      const reminder: AppNotification = {
        id: `n-${Date.now()}`,
        title: "Appointment Reminder",
        message: "Upcoming appointment with Sarah Johnson at 10:30 AM",
        type: "warning",
        category: "appointment",
        timestamp: new Date().toISOString(),
        read: false,
        actionUrl: "/patients",
      };
      addNotification(reminder);
    }, 30000);

    return () => clearTimeout(timer);
  }, [setNotifications, addNotification]);
}

export function useAddNotification() {
  const addNotification = useNotificationStore((s) => s.addNotification);

  return useCallback(
    (partial: Omit<AppNotification, "id" | "timestamp" | "read">) => {
      addNotification({
        ...partial,
        id: `n-${Date.now()}`,
        timestamp: new Date().toISOString(),
        read: false,
      });
    },
    [addNotification]
  );
}
