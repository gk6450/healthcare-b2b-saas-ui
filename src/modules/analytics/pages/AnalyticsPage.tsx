import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card, CardContent } from "@/shared/components/ui/card";
import { PatientTrendsChart } from "@/modules/analytics/components/PatientTrendsChart";
import { DepartmentPieChart } from "@/modules/analytics/components/DepartmentPieChart";
import { RevenueBarChart } from "@/modules/analytics/components/RevenueBarChart";
import { AppointmentLineChart } from "@/modules/analytics/components/AppointmentLineChart";
import {
  fetchMonthlyPatientData,
  fetchDepartmentDistribution,
  fetchRevenueData,
  fetchAppointmentData,
} from "@/shared/services/mockApi";
import { formatCurrency } from "@/shared/utils/formatters";
import type {
  MonthlyPatientData,
  DepartmentDistribution,
  RevenueData,
  AppointmentData,
} from "@/shared/types/analytics";

const summaryCards = [
  { label: "Total Admissions", value: "1,305", change: "+12.5%", icon: Users, color: "text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-500/15" },
  { label: "Appointments", value: "3,335", change: "+8.2%", icon: Calendar, color: "text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-500/15" },
  { label: "Revenue", value: formatCurrency(1586500), change: "+15.3%", icon: DollarSign, color: "text-violet-700 bg-violet-100 dark:text-violet-400 dark:bg-violet-500/15" },
  { label: "Growth Rate", value: "18.7%", change: "+3.1%", icon: TrendingUp, color: "text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-500/15" },
];

export default function AnalyticsPage() {
  const [monthlyData, setMonthlyData] = useState<MonthlyPatientData[]>([]);
  const [deptData, setDeptData] = useState<DepartmentDistribution[]>([]);
  const [revData, setRevData] = useState<RevenueData[]>([]);
  const [aptData, setAptData] = useState<AppointmentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [m, d, r, a] = await Promise.all([
        fetchMonthlyPatientData(),
        fetchDepartmentDistribution(),
        fetchRevenueData(),
        fetchAppointmentData(),
      ]);
      setMonthlyData(m);
      setDeptData(d);
      setRevData(r);
      setAptData(a);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <Skeleton className="h-80 lg:col-span-3" />
          <Skeleton className="h-80 lg:col-span-2" />
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Comprehensive insights into your healthcare facility's performance."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className={`rounded-xl p-2.5 ${card.color}`}>
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-xl font-bold">{card.value}</p>
                    <span className="text-xs font-medium text-emerald-500">{card.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PatientTrendsChart data={monthlyData} />
        </div>
        <div className="lg:col-span-2">
          <DepartmentPieChart data={deptData} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueBarChart data={revData} />
        <AppointmentLineChart data={aptData} />
      </div>
    </div>
  );
}
