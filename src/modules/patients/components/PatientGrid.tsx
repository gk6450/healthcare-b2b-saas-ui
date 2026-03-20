import { AnimatePresence } from "motion/react";
import { PatientCard } from "./PatientCard";
import { EmptyState } from "@/shared/components/common/EmptyState";
import type { Patient } from "@/shared/types/patient";

interface PatientGridProps {
  patients: Patient[];
}

export function PatientGrid({ patients }: PatientGridProps) {
  if (patients.length === 0) {
    return (
      <EmptyState
        title="No patients found"
        description="Try adjusting your search or filters to find what you're looking for."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {patients.map((patient, i) => (
          <PatientCard key={patient.id} patient={patient} index={i} />
        ))}
      </AnimatePresence>
    </div>
  );
}
