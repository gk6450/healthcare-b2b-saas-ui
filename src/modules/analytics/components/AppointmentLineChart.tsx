import { motion } from "motion/react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import type { AppointmentData } from "@/shared/types/analytics";

interface AppointmentLineChartProps {
  data: AppointmentData[];
}

export function AppointmentLineChart({ data }: AppointmentLineChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appointment Metrics</CardTitle>
          <CardDescription>Scheduled, completed, and cancelled appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-fg)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted-fg)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "var(--card)", color: "var(--card-fg)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} labelStyle={{ color: "var(--fg)" }} itemStyle={{ color: "var(--fg)" }} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "var(--fg)" }} />
                <Line type="monotone" dataKey="scheduled" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 4 }} name="Scheduled" />
                <Line type="monotone" dataKey="completed" stroke="var(--chart-2)" strokeWidth={2} dot={{ r: 4 }} name="Completed" />
                <Line type="monotone" dataKey="cancelled" stroke="var(--chart-3)" strokeWidth={2} dot={{ r: 4 }} name="Cancelled" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
