export type NotificationType = "info" | "warning" | "success" | "error";
export type NotificationCategory =
  | "appointment"
  | "lab_result"
  | "system"
  | "patient"
  | "alert";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
