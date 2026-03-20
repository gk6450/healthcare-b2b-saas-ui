import { memo } from "react";
import { motion } from "motion/react";
import { Phone, Mail, Stethoscope, CalendarDays, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";
import { getInitials, getStatusColor, formatDate } from "@/shared/utils/formatters";
import { cn } from "@/shared/utils/cn";
import { usePatientStore } from "@/shared/stores/patientStore";
import type { Patient } from "@/shared/types/patient";

interface PatientCardProps {
  patient: Patient;
  index: number;
}

export const PatientCard = memo(function PatientCard({ patient, index }: PatientCardProps) {
  const openForm = usePatientStore((s) => s.openForm);
  const setDeleteTarget = usePatientStore((s) => s.setDeleteTarget);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      layout
    >
      <Card className="group h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12 shrink-0">
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {getInitials(patient.firstName, patient.lastName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold leading-tight">
                    {patient.firstName} {patient.lastName}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {patient.age} yrs &middot; {patient.gender}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={cn("shrink-0 text-[10px] capitalize", getStatusColor(patient.status))}
                >
                  {patient.status}
                </Badge>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Stethoscope className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate">{patient.condition}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span>Last visit: {formatDate(patient.lastVisit)}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3">
            <Badge variant="outline" className="text-[10px]">
              {patient.department}
            </Badge>
            <div className="flex gap-1">
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                    <Phone className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top"><p className="text-xs">{patient.phone}</p></TooltipContent>
              </Tooltip>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                    <Mail className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top"><p className="text-xs">{patient.email}</p></TooltipContent>
              </Tooltip>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => openForm(patient)}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-500/15 dark:hover:text-blue-400 transition-colors"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top"><p className="text-xs">Edit</p></TooltipContent>
              </Tooltip>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setDeleteTarget(patient)}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-500/15 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top"><p className="text-xs">Delete</p></TooltipContent>
              </Tooltip>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-2">
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">BP</p>
              <p className="text-xs font-medium">{patient.vitals.bloodPressure}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">HR</p>
              <p className="text-xs font-medium">{patient.vitals.heartRate}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-muted-foreground">SpO2</p>
              <p className="text-xs font-medium">{patient.vitals.oxygenSaturation}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});
