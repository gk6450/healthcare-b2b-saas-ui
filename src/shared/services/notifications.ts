export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!("Notification" in window)) {
    console.warn("This browser does not support notifications");
    return "denied";
  }

  if (Notification.permission === "granted") {
    return "granted";
  }

  const permission = await Notification.requestPermission();
  return permission;
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) {
    console.warn("Service workers not supported");
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });
    console.log("Service Worker registered with scope:", registration.scope);
    return registration;
  } catch (error) {
    console.error("Service Worker registration failed:", error);
    return null;
  }
}

export function sendLocalNotification(
  title: string,
  options?: NotificationOptions
): Notification | null {
  if (Notification.permission !== "granted") {
    console.warn("Notification permission not granted");
    return null;
  }

  return new Notification(title, {
    icon: "/favicon.svg",
    badge: "/favicon.svg",
    ...options,
  });
}

export function sendWelcomeNotification(displayName: string) {
  sendLocalNotification(`Welcome back, ${displayName}!`, {
    body: "You have new updates in your healthcare dashboard.",
    tag: "welcome",
  });
}

export function sendAppointmentReminder(patientName: string, time: string) {
  sendLocalNotification("Appointment Reminder", {
    body: `Upcoming appointment with ${patientName} at ${time}`,
    tag: "appointment-reminder",
  });
}
