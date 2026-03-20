import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/tooltip";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/patients", icon: Users, label: "Patients" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-border bg-sidebar transition-[width] duration-200 ease-in-out",
        collapsed ? "w-[68px]" : "w-[220px]"
      )}
    >
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-center border-b border-border">
        <Link
          to="/"
          className={cn(
            "flex items-center hover:opacity-80 transition-opacity",
            collapsed ? "justify-center" : "w-full gap-3 px-5"
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Plus className="h-5 w-5 text-primary-foreground" strokeWidth={3} />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">
              MedHub
            </span>
          )}
        </Link>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-3">
        <div
          className={cn(
            "flex flex-col gap-1",
            collapsed ? "items-center px-0" : "px-3"
          )}
        >
          {navItems.map((item) => {
            const navLink = (
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center rounded-lg text-sm font-medium transition-colors duration-150",
                    collapsed
                      ? "h-10 w-10 justify-center"
                      : "gap-3 px-3 py-2.5 w-full",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  )
                }
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.to} delayDuration={0}>
                  <TooltipTrigger asChild>{navLink}</TooltipTrigger>
                  <TooltipContent side="right" sideOffset={14} className="font-medium">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.to}>{navLink}</div>;
          })}
        </div>
      </nav>

      {/* Collapse toggle */}
      <div className="shrink-0 border-t border-border py-2">
        <div
          className={cn(
            "flex",
            collapsed ? "justify-center" : "px-3"
          )}
        >
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                onClick={onToggle}
                className={cn(
                  collapsed
                    ? "h-10 w-10 p-0"
                    : "h-9 w-full justify-start gap-2 px-3"
                )}
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4 shrink-0" />
                ) : (
                  <>
                    <PanelLeftClose className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-medium">Collapse</span>
                  </>
                )}
              </Button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" sideOffset={14} className="font-medium">
                Expand sidebar
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </div>
    </aside>
  );
}
