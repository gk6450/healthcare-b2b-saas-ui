import { motion } from "motion/react";
import {
  Calendar,
  FileText,
  UserPlus,
  UserCheck,
  Pill,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { formatRelativeTime, getInitials } from "@/shared/utils/formatters";
import { cn } from "@/shared/utils/cn";
import type { RecentActivityItem } from "@/shared/types/analytics";

const activityIcons = {
  appointment: Calendar,
  lab_result: FileText,
  admission: UserPlus,
  discharge: UserCheck,
  prescription: Pill,
};

const activityColors = {
  appointment: "text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-500/15",
  lab_result: "text-violet-700 bg-violet-100 dark:text-violet-400 dark:bg-violet-500/15",
  admission: "text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-500/15",
  discharge: "text-slate-600 bg-slate-100 dark:text-slate-400 dark:bg-slate-500/15",
  prescription: "text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-500/15",
};

interface RecentActivityProps {
  activities: RecentActivityItem[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-[380px] overflow-y-auto">
            {activities.map((activity, i) => {
              const Icon = activityIcons[activity.type];
              const [first = "", last = ""] = activity.patientName.split(" ");
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="flex items-start gap-3 border-b border-border/50 px-5 py-3 last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <Avatar className="mt-0.5 h-8 w-8 shrink-0">
                    <AvatarFallback className="text-xs">
                      {getInitials(first, last)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className={cn("rounded-md p-1", activityColors[activity.type])}>
                        <Icon className="h-3 w-3" />
                      </div>
                      <span className="text-sm font-medium">{activity.title}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground truncate">
                      {activity.patientName} &mdash; {activity.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground/70">
                    {formatRelativeTime(activity.timestamp)}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
