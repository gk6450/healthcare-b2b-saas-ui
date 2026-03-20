import { memo } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";
import { TableRow, TableCell } from "@/shared/components/ui/table";
import { getInitials, getStatusColor, formatDate } from "@/shared/utils/formatters";
import { cn } from "@/shared/utils/cn";
import { usePatientStore } from "@/shared/stores/patientStore";
import type { Patient } from "@/shared/types/patient";

interface PatientRowProps {
  patient: Patient;
}

export const PatientRow = memo(function PatientRow({ patient }: PatientRowProps) {
  const openForm = usePatientStore((s) => s.openForm);
  const setDeleteTarget = usePatientStore((s) => s.setDeleteTarget);

  return (
    <TableRow className="group">
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
              {getInitials(patient.firstName, patient.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">
              {patient.firstName} {patient.lastName}
            </p>
            <p className="text-xs text-muted-foreground">
              {patient.age} yrs &middot; {patient.gender}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>{patient.condition}</TableCell>
      <TableCell>
        <Badge variant="outline" className="text-[10px]">
          {patient.department}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge
          variant="secondary"
          className={cn("text-[10px] capitalize", getStatusColor(patient.status))}
        >
          {patient.status}
        </Badge>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {formatDate(patient.lastVisit)}
      </TableCell>
      <TableCell>
        <div className="flex gap-3 text-xs">
          <span>{patient.vitals.bloodPressure}</span>
          <span>{patient.vitals.heartRate} bpm</span>
          <span>{patient.vitals.oxygenSaturation}%</span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openForm(patient)}>
                <Pencil className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Edit</TooltipContent>
          </Tooltip>
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => setDeleteTarget(patient)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete</TooltipContent>
          </Tooltip>
        </div>
      </TableCell>
    </TableRow>
  );
});
