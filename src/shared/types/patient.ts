export type PatientStatus = "active" | "discharged" | "critical" | "scheduled";
export type Gender = "male" | "female" | "other";
export type Department =
  | "Cardiology"
  | "Neurology"
  | "Orthopedics"
  | "Pediatrics"
  | "Oncology"
  | "General Medicine"
  | "Dermatology"
  | "Ophthalmology";

export interface Vitals {
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  oxygenSaturation: number;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: Gender;
  email: string;
  phone: string;
  condition: string;
  department: Department;
  status: PatientStatus;
  lastVisit: string;
  nextAppointment: string | null;
  vitals: Vitals;
  avatar: string;
  admissionDate: string;
  insuranceProvider: string;
  doctorAssigned: string;
}

export type ViewMode = "grid" | "list";
