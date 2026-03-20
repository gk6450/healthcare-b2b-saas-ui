import { patients } from "@/data/patients";
import { dashboardStats, recentActivities, weeklyVisits } from "@/data/analytics";
import {
  monthlyPatientData,
  departmentDistribution,
  revenueData,
  appointmentData,
} from "@/data/analytics";
import { notifications as mockNotifications } from "@/data/notifications";
import type { Patient, Department, PatientStatus } from "@/shared/types/patient";

function delay(ms: number = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms + Math.random() * 200));
}

export async function fetchPatients(filters?: {
  search?: string;
  department?: Department | "all";
  status?: PatientStatus | "all";
}): Promise<Patient[]> {
  await delay(400);
  let result = [...patients];

  if (filters?.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.firstName.toLowerCase().includes(q) ||
        p.lastName.toLowerCase().includes(q) ||
        p.condition.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q)
    );
  }

  if (filters?.department && filters.department !== "all") {
    result = result.filter((p) => p.department === filters.department);
  }

  if (filters?.status && filters.status !== "all") {
    result = result.filter((p) => p.status === filters.status);
  }

  return result;
}

export async function fetchPatientById(id: string): Promise<Patient | null> {
  await delay(200);
  return patients.find((p) => p.id === id) ?? null;
}

export async function fetchDashboardStats() {
  await delay(300);
  return dashboardStats;
}

export async function fetchRecentActivities() {
  await delay(350);
  return recentActivities;
}

export async function fetchWeeklyVisits() {
  await delay(250);
  return weeklyVisits;
}

export async function fetchMonthlyPatientData() {
  await delay(300);
  return monthlyPatientData;
}

export async function fetchDepartmentDistribution() {
  await delay(250);
  return departmentDistribution;
}

export async function fetchRevenueData() {
  await delay(300);
  return revenueData;
}

export async function fetchAppointmentData() {
  await delay(250);
  return appointmentData;
}

export async function fetchNotifications() {
  await delay(200);
  return [...mockNotifications];
}
