import { useState, useEffect, type FormEvent } from "react";
import { motion } from "motion/react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { usePatientStore } from "@/shared/stores/patientStore";
import { useAddNotification } from "@/shared/hooks/useNotifications";
import { sendLocalNotification } from "@/shared/services/notifications";
import { toast } from "sonner";
import type { Patient, Department, PatientStatus, Gender } from "@/shared/types/patient";

const departments: Department[] = [
  "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
  "Oncology", "General Medicine", "Dermatology", "Ophthalmology",
];
const statuses: PatientStatus[] = ["active", "critical", "scheduled", "discharged"];
const genders: Gender[] = ["male", "female", "other"];

function emptyForm(): Omit<Patient, "id" | "avatar"> {
  return {
    firstName: "",
    lastName: "",
    age: 0,
    gender: "male",
    email: "",
    phone: "",
    condition: "",
    department: "General Medicine",
    status: "active",
    lastVisit: new Date().toISOString().split("T")[0],
    nextAppointment: null,
    vitals: { bloodPressure: "120/80", heartRate: 72, temperature: 98.6, oxygenSaturation: 98 },
    admissionDate: new Date().toISOString().split("T")[0],
    insuranceProvider: "",
    doctorAssigned: "",
  };
}

export function PatientFormDialog() {
  const { isFormOpen, editingPatient, closeForm, addPatient, updatePatient } = usePatientStore();
  const addNotification = useAddNotification();
  const [form, setForm] = useState(emptyForm());
  const [saving, setSaving] = useState(false);

  const isEdit = !!editingPatient;

  useEffect(() => {
    if (editingPatient) {
      const { id: _id, avatar: _av, ...rest } = editingPatient;
      setForm(rest);
    } else {
      setForm(emptyForm());
    }
  }, [editingPatient, isFormOpen]);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.condition.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));

    if (isEdit && editingPatient) {
      const updated: Patient = { ...editingPatient, ...form };
      updatePatient(updated);
      toast.success(`${form.firstName} ${form.lastName}'s record updated.`);
    } else {
      const newPatient: Patient = {
        ...form,
        id: `p-${Date.now()}`,
        avatar: "",
      };
      addPatient(newPatient);

      toast.success(`${form.firstName} ${form.lastName} added successfully.`);

      sendLocalNotification("New Patient Added", {
        body: `${form.firstName} ${form.lastName} has been registered in ${form.department}.`,
      });
      addNotification({
        title: "New Patient Registered",
        message: `${form.firstName} ${form.lastName} (${form.condition}) added to ${form.department}.`,
        type: "success",
        category: "patient",
      });
    }

    setSaving(false);
    closeForm();
  }

  return (
    <Dialog open={isFormOpen} onOpenChange={(open) => !open && closeForm()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Patient" : "Add New Patient"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Update patient information below." : "Fill in the details to register a new patient."}
          </DialogDescription>
        </DialogHeader>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 pt-2"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First Name *</Label>
              <Input id="firstName" value={form.firstName} onChange={(e) => updateField("firstName", e.target.value)} placeholder="John" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input id="lastName" value={form.lastName} onChange={(e) => updateField("lastName", e.target.value)} placeholder="Doe" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="age">Age</Label>
              <Input id="age" type="number" min={0} max={150} value={form.age || ""} onChange={(e) => updateField("age", Number(e.target.value))} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="gender">Gender</Label>
              <select id="gender" value={form.gender} onChange={(e) => updateField("gender", e.target.value as Gender)} className="flex h-9 w-full rounded-md border border-input bg-card text-card-foreground px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                {genders.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="status">Status</Label>
              <select id="status" value={form.status} onChange={(e) => updateField("status", e.target.value as PatientStatus)} className="flex h-9 w-full rounded-md border border-input bg-card text-card-foreground px-3 py-1 text-sm shadow-xs transition-colors capitalize focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="patient@email.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="(555) 123-4567" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="condition">Condition *</Label>
            <Input id="condition" value={form.condition} onChange={(e) => updateField("condition", e.target.value)} placeholder="e.g. Hypertension" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="department">Department</Label>
              <select id="department" value={form.department} onChange={(e) => updateField("department", e.target.value as Department)} className="flex h-9 w-full rounded-md border border-input bg-card text-card-foreground px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                {departments.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="doctor">Doctor Assigned</Label>
              <Input id="doctor" value={form.doctorAssigned} onChange={(e) => updateField("doctorAssigned", e.target.value)} placeholder="Dr. Smith" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="insurance">Insurance Provider</Label>
              <Input id="insurance" value={form.insuranceProvider} onChange={(e) => updateField("insuranceProvider", e.target.value)} placeholder="BlueCross" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="nextAppt">Next Appointment</Label>
              <Input id="nextAppt" type="date" value={form.nextAppointment || ""} onChange={(e) => updateField("nextAppointment", e.target.value || null)} />
            </div>
          </div>

          <fieldset className="rounded-lg border border-border p-3">
            <legend className="px-2 text-xs font-medium text-muted-foreground">Vitals</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="space-y-1">
                <Label className="text-xs">BP</Label>
                <Input value={form.vitals.bloodPressure} onChange={(e) => setForm((prev) => ({ ...prev, vitals: { ...prev.vitals, bloodPressure: e.target.value } }))} placeholder="120/80" className="h-8 text-xs" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Heart Rate</Label>
                <Input type="number" value={form.vitals.heartRate} onChange={(e) => setForm((prev) => ({ ...prev, vitals: { ...prev.vitals, heartRate: Number(e.target.value) } }))} className="h-8 text-xs" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Temp (°F)</Label>
                <Input type="number" step="0.1" value={form.vitals.temperature} onChange={(e) => setForm((prev) => ({ ...prev, vitals: { ...prev.vitals, temperature: Number(e.target.value) } }))} className="h-8 text-xs" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">SpO2 %</Label>
                <Input type="number" value={form.vitals.oxygenSaturation} onChange={(e) => setForm((prev) => ({ ...prev, vitals: { ...prev.vitals, oxygenSaturation: Number(e.target.value) } }))} className="h-8 text-xs" />
              </div>
            </div>
          </fieldset>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={closeForm}>Cancel</Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{isEdit ? "Updating..." : "Adding..."}</>
              ) : (
                isEdit ? "Update Patient" : "Add Patient"
              )}
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}
