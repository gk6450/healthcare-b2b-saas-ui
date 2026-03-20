import { useEffect, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Users, Plus } from "lucide-react";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { ViewToggle } from "@/modules/patients/components/ViewToggle";
import { PatientSearch } from "@/modules/patients/components/PatientSearch";
import { PatientGrid } from "@/modules/patients/components/PatientGrid";
import { PatientList } from "@/modules/patients/components/PatientList";
import { PatientFormDialog } from "@/modules/patients/components/PatientFormDialog";
import { DeleteConfirmDialog } from "@/modules/patients/components/DeleteConfirmDialog";
import { usePatientStore } from "@/shared/stores/patientStore";
import { fetchPatients } from "@/shared/services/mockApi";

export default function PatientsPage() {
  const {
    patients,
    viewMode,
    searchQuery,
    departmentFilter,
    statusFilter,
    isLoading,
    setPatients,
    setViewMode,
    setLoading,
    openForm,
  } = usePatientStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    if (searchParams.get("action") === "add") {
      openForm();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, openForm, setSearchParams]);

  const loadPatients = useCallback(async () => {
    setLoading(true);
    const data = await fetchPatients({
      search: searchQuery,
      department: departmentFilter,
      status: statusFilter,
    });
    setPatients(data);
    setLoading(false);
  }, [searchQuery, departmentFilter, statusFilter, setPatients, setLoading]);

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(loadPatients, 300);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [loadPatients]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description="Manage and view all patient records."
        actions={
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Badge variant="secondary" className="gap-1.5 py-1">
              <Users className="h-3.5 w-3.5" />
              {patients.length} patients
            </Badge>
            <ViewToggle mode={viewMode} onChange={setViewMode} />
            <Button size="sm" onClick={() => openForm()} className="gap-1.5">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Patient</span>
            </Button>
          </div>
        }
      />

      <PatientSearch />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {viewMode === "grid" ? (
              <PatientGrid patients={patients} />
            ) : (
              <PatientList patients={patients} />
            )}
          </motion.div>
        </AnimatePresence>
      )}

      <PatientFormDialog />
      <DeleteConfirmDialog />
    </div>
  );
}
