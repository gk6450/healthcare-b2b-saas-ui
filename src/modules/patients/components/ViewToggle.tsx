import { LayoutGrid, List } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/shared/utils/cn";
import type { ViewMode } from "@/shared/types/patient";

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="relative flex rounded-lg border border-border bg-muted p-0.5">
      <motion.div
        className="absolute inset-y-0.5 rounded-md bg-background shadow-sm"
        initial={false}
        animate={{
          left: mode === "grid" ? "2px" : "50%",
          right: mode === "list" ? "2px" : "50%",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      <button
        onClick={() => onChange("grid")}
        className={cn(
          "relative z-10 flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
          mode === "grid" ? "text-foreground" : "text-muted-foreground"
        )}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Grid
      </button>
      <button
        onClick={() => onChange("list")}
        className={cn(
          "relative z-10 flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
          mode === "list" ? "text-foreground" : "text-muted-foreground"
        )}
      >
        <List className="h-3.5 w-3.5" />
        List
      </button>
    </div>
  );
}
