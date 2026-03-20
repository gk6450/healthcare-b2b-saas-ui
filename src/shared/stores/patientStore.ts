import { create } from "zustand";
import type { Patient, ViewMode, Department, PatientStatus } from "@/shared/types/patient";

interface PatientState {
  patients: Patient[];
  selectedPatient: Patient | null;
  viewMode: ViewMode;
  searchQuery: string;
  departmentFilter: Department | "all";
  statusFilter: PatientStatus | "all";
  isLoading: boolean;
  isFormOpen: boolean;
  editingPatient: Patient | null;
  deleteTarget: Patient | null;

  setPatients: (patients: Patient[]) => void;
  setSelectedPatient: (patient: Patient | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setSearchQuery: (query: string) => void;
  setDepartmentFilter: (department: Department | "all") => void;
  setStatusFilter: (status: PatientStatus | "all") => void;
  setLoading: (loading: boolean) => void;
  openForm: (patient?: Patient) => void;
  closeForm: () => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (patient: Patient) => void;
  setDeleteTarget: (patient: Patient | null) => void;
  deletePatient: (id: string) => void;
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  selectedPatient: null,
  viewMode: "grid",
  searchQuery: "",
  departmentFilter: "all",
  statusFilter: "all",
  isLoading: false,
  isFormOpen: false,
  editingPatient: null,
  deleteTarget: null,

  setPatients: (patients) => set({ patients }),
  setSelectedPatient: (selectedPatient) => set({ selectedPatient }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setDepartmentFilter: (departmentFilter) => set({ departmentFilter }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setLoading: (isLoading) => set({ isLoading }),

  openForm: (patient) =>
    set({ isFormOpen: true, editingPatient: patient ?? null }),
  closeForm: () => set({ isFormOpen: false, editingPatient: null }),

  addPatient: (patient) => {
    const updated = [patient, ...get().patients];
    set({ patients: updated });
  },

  updatePatient: (patient) => {
    const updated = get().patients.map((p) =>
      p.id === patient.id ? patient : p
    );
    set({ patients: updated });
  },

  setDeleteTarget: (deleteTarget) => set({ deleteTarget }),

  deletePatient: (id) => {
    const updated = get().patients.filter((p) => p.id !== id);
    set({ patients: updated, deleteTarget: null });
  },
}));
