import type { ReactNode } from "react";
import { useAuthListener } from "@/shared/hooks/useAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
  useAuthListener();
  return <>{children}</>;
}
