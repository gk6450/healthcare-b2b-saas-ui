import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { Badge } from "@/shared/components/ui/badge";
import { usePatientStore } from "@/shared/stores/patientStore";
import type { Department, PatientStatus } from "@/shared/types/patient";

const departments: Department[] = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Oncology",
  "General Medicine",
  "Dermatology",
  "Ophthalmology",
];

const statuses: PatientStatus[] = ["active", "critical", "scheduled", "discharged"];

export function PatientSearch() {
  const {
    searchQuery,
    departmentFilter,
    statusFilter,
    setSearchQuery,
    setDepartmentFilter,
    setStatusFilter,
  } = usePatientStore();

  const hasFilters = departmentFilter !== "all" || statusFilter !== "all";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search patients by name, condition, or department..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {hasFilters && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[10px]">
                {(departmentFilter !== "all" ? 1 : 0) + (statusFilter !== "all" ? 1 : 0)}
              </Badge>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Department</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setDepartmentFilter("all")}>
            All Departments {departmentFilter === "all" && "✓"}
          </DropdownMenuItem>
          {departments.map((dept) => (
            <DropdownMenuItem
              key={dept}
              onClick={() => setDepartmentFilter(dept)}
            >
              {dept} {departmentFilter === dept && "✓"}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Status</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setStatusFilter("all")}>
            All Statuses {statusFilter === "all" && "✓"}
          </DropdownMenuItem>
          {statuses.map((status) => (
            <DropdownMenuItem
              key={status}
              onClick={() => setStatusFilter(status)}
              className="capitalize"
            >
              {status} {statusFilter === status && "✓"}
            </DropdownMenuItem>
          ))}
          {hasFilters && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  setDepartmentFilter("all");
                  setStatusFilter("all");
                }}
                className="text-destructive"
              >
                Clear All Filters
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
