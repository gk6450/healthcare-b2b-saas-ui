import { motion } from "motion/react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { PatientRow } from "./PatientRow";
import { EmptyState } from "@/shared/components/common/EmptyState";
import type { Patient } from "@/shared/types/patient";

interface PatientListProps {
  patients: Patient[];
}

export function PatientList({ patients }: PatientListProps) {
  if (patients.length === 0) {
    return (
      <EmptyState
        title="No patients found"
        description="Try adjusting your search or filters to find what you're looking for."
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-border"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Patient</TableHead>
            <TableHead>Condition</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Visit</TableHead>
            <TableHead>Vitals</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {patients.map((patient) => (
            <PatientRow key={patient.id} patient={patient} />
          ))}
        </TableBody>
      </Table>
    </motion.div>
  );
}
