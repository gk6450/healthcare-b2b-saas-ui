import { useEffect, useState } from "react";
import {
  Users,
  Calendar,
  DollarSign,
  Stethoscope,
  BedDouble,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { StatCard } from "@/modules/dashboard/components/StatCard";
import { OverviewChart } from "@/modules/dashboard/components/OverviewChart";
import { RecentActivity } from "@/modules/dashboard/components/RecentActivity";
import { QuickActions } from "@/modules/dashboard/components/QuickActions";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  fetchDashboardStats,
  fetchRecentActivities,
  fetchWeeklyVisits,
} from "@/shared/services/mockApi";
import { formatCurrency, formatNumber } from "@/shared/utils/formatters";
import type { DashboardStats, RecentActivityItem, WeeklyVisitData } from "@/shared/types/analytics";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<RecentActivityItem[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyVisitData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [s, a, w] = await Promise.all([
        fetchDashboardStats(),
        fetchRecentActivities(),
        fetchWeeklyVisits(),
      ]);
      setStats(s);
      setActivities(a);
      setWeeklyData(w);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[130px]" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <Skeleton className="h-[380px] lg:col-span-3" />
          <Skeleton className="h-[380px] lg:col-span-2" />
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Patients",
      value: formatNumber(stats.totalPatients),
      change: stats.totalPatientsChange,
      icon: Users,
      iconColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
    },
    {
      title: "Appointments Today",
      value: String(stats.appointmentsToday),
      change: stats.appointmentsTodayChange,
      icon: Calendar,
      iconColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      title: "Revenue (Month)",
      value: formatCurrency(stats.revenueThisMonth),
      change: stats.revenueChange,
      icon: DollarSign,
      iconColor: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
    },
    {
      title: "Active Treatments",
      value: String(stats.activeTreatments),
      change: stats.activeTreatmentsChange,
      icon: Stethoscope,
      iconColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    },
    {
      title: "Bed Occupancy",
      value: `${stats.bedOccupancy}%`,
      change: stats.bedOccupancyChange,
      icon: BedDouble,
      iconColor: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
    },
    {
      title: "Avg Wait Time",
      value: `${stats.avgWaitTime} min`,
      change: stats.avgWaitTimeChange,
      icon: Clock,
      iconColor: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back. Here's an overview of your healthcare facility."
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, i) => (
          <StatCard key={stat.title} {...stat} index={i} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 min-h-[380px]">
          <OverviewChart data={weeklyData} />
        </div>
        <div className="lg:col-span-2 min-h-[380px]">
          <QuickActions />
        </div>
      </div>

      <RecentActivity activities={activities} />
    </div>
  );
}
