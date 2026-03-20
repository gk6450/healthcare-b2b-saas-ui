import type {
  DashboardStats,
  RecentActivityItem,
  WeeklyVisitData,
  MonthlyPatientData,
  DepartmentDistribution,
  RevenueData,
  AppointmentData,
} from "@/shared/types/analytics";

export const dashboardStats: DashboardStats = {
  totalPatients: 1284,
  totalPatientsChange: 12.5,
  appointmentsToday: 42,
  appointmentsTodayChange: -3.2,
  revenueThisMonth: 284500,
  revenueChange: 8.7,
  activeTreatments: 156,
  activeTreatmentsChange: 5.1,
  bedOccupancy: 78,
  bedOccupancyChange: 2.3,
  avgWaitTime: 18,
  avgWaitTimeChange: -12.0,
};

export const recentActivities: RecentActivityItem[] = [
  {
    id: "a1",
    type: "appointment",
    title: "Appointment Completed",
    description: "Regular checkup completed successfully",
    timestamp: "2026-03-20T09:30:00",
    patientName: "Sarah Johnson",
    avatar: "",
  },
  {
    id: "a2",
    type: "lab_result",
    title: "Lab Results Ready",
    description: "Blood panel results are now available",
    timestamp: "2026-03-20T09:15:00",
    patientName: "James Williams",
    avatar: "",
  },
  {
    id: "a3",
    type: "admission",
    title: "New Admission",
    description: "Emergency admission - cardiac monitoring required",
    timestamp: "2026-03-20T08:45:00",
    patientName: "Matthew Lewis",
    avatar: "",
  },
  {
    id: "a4",
    type: "discharge",
    title: "Patient Discharged",
    description: "Recovery complete, follow-up in 2 weeks",
    timestamp: "2026-03-20T08:20:00",
    patientName: "Jennifer Lee",
    avatar: "",
  },
  {
    id: "a5",
    type: "prescription",
    title: "Prescription Updated",
    description: "Medication dosage adjusted per lab results",
    timestamp: "2026-03-20T07:50:00",
    patientName: "Linda Wilson",
    avatar: "",
  },
  {
    id: "a6",
    type: "appointment",
    title: "Appointment Scheduled",
    description: "Follow-up appointment scheduled for next week",
    timestamp: "2026-03-20T07:30:00",
    patientName: "Emily Davis",
    avatar: "",
  },
  {
    id: "a7",
    type: "lab_result",
    title: "Lab Results Ready",
    description: "MRI scan results are now available",
    timestamp: "2026-03-19T17:45:00",
    patientName: "Patricia Moore",
    avatar: "",
  },
  {
    id: "a8",
    type: "admission",
    title: "New Admission",
    description: "Scheduled admission for surgery prep",
    timestamp: "2026-03-19T16:30:00",
    patientName: "Andrew Hall",
    avatar: "",
  },
];

export const weeklyVisits: WeeklyVisitData[] = [
  { day: "Mon", visits: 45, newPatients: 8 },
  { day: "Tue", visits: 52, newPatients: 12 },
  { day: "Wed", visits: 49, newPatients: 6 },
  { day: "Thu", visits: 63, newPatients: 15 },
  { day: "Fri", visits: 58, newPatients: 11 },
  { day: "Sat", visits: 30, newPatients: 4 },
  { day: "Sun", visits: 18, newPatients: 2 },
];

export const monthlyPatientData: MonthlyPatientData[] = [
  { month: "Oct", admissions: 180, discharges: 165, outpatient: 420 },
  { month: "Nov", admissions: 195, discharges: 178, outpatient: 445 },
  { month: "Dec", admissions: 210, discharges: 190, outpatient: 380 },
  { month: "Jan", admissions: 225, discharges: 200, outpatient: 460 },
  { month: "Feb", admissions: 240, discharges: 220, outpatient: 490 },
  { month: "Mar", admissions: 255, discharges: 230, outpatient: 510 },
];

export const departmentDistribution: DepartmentDistribution[] = [
  { name: "Cardiology", value: 245, fill: "var(--chart-1)" },
  { name: "Neurology", value: 180, fill: "var(--chart-2)" },
  { name: "Orthopedics", value: 210, fill: "var(--chart-3)" },
  { name: "Pediatrics", value: 160, fill: "var(--chart-4)" },
  { name: "Oncology", value: 140, fill: "var(--chart-5)" },
  { name: "General Medicine", value: 200, fill: "var(--color-success)" },
  { name: "Dermatology", value: 85, fill: "#ec4899" },
  { name: "Ophthalmology", value: 64, fill: "#f97316" },
];

export const revenueData: RevenueData[] = [
  { month: "Oct", revenue: 245000, expenses: 180000, profit: 65000 },
  { month: "Nov", revenue: 262000, expenses: 185000, profit: 77000 },
  { month: "Dec", revenue: 230000, expenses: 195000, profit: 35000 },
  { month: "Jan", revenue: 275000, expenses: 188000, profit: 87000 },
  { month: "Feb", revenue: 290000, expenses: 192000, profit: 98000 },
  { month: "Mar", revenue: 284500, expenses: 190000, profit: 94500 },
];

export const appointmentData: AppointmentData[] = [
  { month: "Oct", scheduled: 520, completed: 480, cancelled: 40 },
  { month: "Nov", scheduled: 550, completed: 510, cancelled: 35 },
  { month: "Dec", scheduled: 480, completed: 430, cancelled: 50 },
  { month: "Jan", scheduled: 580, completed: 540, cancelled: 38 },
  { month: "Feb", scheduled: 610, completed: 570, cancelled: 32 },
  { month: "Mar", scheduled: 595, completed: 555, cancelled: 28 },
];
