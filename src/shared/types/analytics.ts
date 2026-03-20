export interface MonthlyPatientData {
  month: string;
  admissions: number;
  discharges: number;
  outpatient: number;
}

export interface DepartmentDistribution {
  name: string;
  value: number;
  fill: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface AppointmentData {
  month: string;
  scheduled: number;
  completed: number;
  cancelled: number;
}

export interface DashboardStats {
  totalPatients: number;
  totalPatientsChange: number;
  appointmentsToday: number;
  appointmentsTodayChange: number;
  revenueThisMonth: number;
  revenueChange: number;
  activeTreatments: number;
  activeTreatmentsChange: number;
  bedOccupancy: number;
  bedOccupancyChange: number;
  avgWaitTime: number;
  avgWaitTimeChange: number;
}

export interface RecentActivityItem {
  id: string;
  type: "appointment" | "admission" | "lab_result" | "discharge" | "prescription";
  title: string;
  description: string;
  timestamp: string;
  patientName: string;
  avatar: string;
}

export interface WeeklyVisitData {
  day: string;
  visits: number;
  newPatients: number;
}
