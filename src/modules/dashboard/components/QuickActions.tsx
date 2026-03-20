import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { UserPlus, FileBarChart, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/cn";
import { useAddNotification } from "@/shared/hooks/useNotifications";
import { sendLocalNotification } from "@/shared/services/notifications";

const actions = [
  {
    icon: UserPlus,
    label: "Add Patient",
    color: "text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-500/15",
    route: "/patients?action=add",
  },
  {
    icon: FileBarChart,
    label: "View Reports",
    color: "text-violet-700 bg-violet-100 dark:text-violet-400 dark:bg-violet-500/15",
    route: "/analytics",
  },
  {
    icon: Bell,
    label: "Send Notification",
    color: "text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-500/15",
    route: null,
  },
];

export function QuickActions() {
  const navigate = useNavigate();
  const addNotification = useAddNotification();

  function handleAction(action: (typeof actions)[0]) {
    if (action.label === "Send Notification") {
      sendLocalNotification("Test Notification", {
        body: "This is a test push notification from MedHub.",
      });
      addNotification({
        title: "Test Notification Sent",
        message: "A test push notification was triggered from the dashboard.",
        type: "info",
        category: "system",
      });
      return;
    }
    if (action.route) {
      navigate(action.route);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="h-full"
    >
      <Card className="flex h-full flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 items-center">
          <div className="grid w-full grid-cols-3 gap-3">
            {actions.map((action, i) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleAction(action)}
                className="flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card p-5 transition-colors hover:bg-muted/50"
              >
                <div className={cn("rounded-lg p-3", action.color)}>
                  <action.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium text-center">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
