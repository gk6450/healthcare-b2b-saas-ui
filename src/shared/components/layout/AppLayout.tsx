import { useState } from "react";
import { Outlet } from "react-router-dom";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { useIsMobile } from "@/shared/hooks/useMediaQuery";
import { NotificationProvider } from "@/app/providers/NotificationProvider";
import { cn } from "@/shared/utils/cn";

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <TooltipProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-background">
          {!isMobile && (
            <Sidebar
              collapsed={sidebarCollapsed}
              onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
          )}

          <MobileNav open={mobileNavOpen} onOpenChange={setMobileNavOpen} />

          <div
            className={cn(
              "flex min-h-screen flex-col transition-[margin-left] duration-200 ease-in-out",
              !isMobile && (sidebarCollapsed ? "ml-[68px]" : "ml-[220px]")
            )}
          >
            <Header onMobileMenuToggle={() => setMobileNavOpen(true)} />
            <main className="flex-1 p-4 sm:p-6">
              <Outlet />
            </main>
          </div>
        </div>
      </NotificationProvider>
    </TooltipProvider>
  );
}
