import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import type { MonthlyPatientData } from "@/shared/types/analytics";

interface PatientTrendsChartProps {
  data: MonthlyPatientData[];
}

export function PatientTrendsChart({ data }: PatientTrendsChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Patient Trends</CardTitle>
          <CardDescription>Admissions, discharges, and outpatient visits over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="disGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-5)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--chart-5)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-fg)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-fg)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "var(--card)", color: "var(--card-fg)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} labelStyle={{ color: "var(--fg)" }} itemStyle={{ color: "var(--fg)" }} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "var(--fg)" }} />
                <Area type="monotone" dataKey="admissions" stroke="var(--chart-1)" fill="url(#admGrad)" strokeWidth={2} name="Admissions" />
                <Area type="monotone" dataKey="discharges" stroke="var(--chart-2)" fill="url(#disGrad)" strokeWidth={2} name="Discharges" />
                <Area type="monotone" dataKey="outpatient" stroke="var(--chart-5)" fill="url(#outGrad)" strokeWidth={2} name="Outpatient" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
