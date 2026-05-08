import { cn } from "@/lib/utils";
import {
  Calendar,
  CheckSquare,
  FileText,
  FolderOpen,
  Home,
  MessageSquare,
  MoreHorizontal,
  Presentation,
  StickyNote,
  Table2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import { APP_COLORS } from "../utils/appColors";

interface BottomNavItem {
  id: AppId;
  label: string;
  icon: React.ReactNode;
}

const PRIMARY_ITEMS: BottomNavItem[] = [
  { id: "home", label: "Home", icon: <Home size={20} /> },
  { id: "tasks", label: "Tasks", icon: <CheckSquare size={20} /> },
  { id: "chat", label: "Chat", icon: <MessageSquare size={20} /> },
  { id: "projects", label: "Projects", icon: <FolderOpen size={20} /> },
];

const MORE_ITEMS: BottomNavItem[] = [
  { id: "documents", label: "Documents", icon: <FileText size={18} /> },
  { id: "sheets", label: "Sheets", icon: <Table2 size={18} /> },
  { id: "presentations", label: "Slides", icon: <Presentation size={18} /> },
  { id: "notes", label: "Notes", icon: <StickyNote size={18} /> },
  { id: "calendar", label: "Calendar", icon: <Calendar size={18} /> },
  { id: "people", label: "People", icon: <Users size={18} /> },
];

export default function BottomNav() {
  const { activeApp, setActiveApp } = useWorkspace();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = MORE_ITEMS.some((i) => i.id === activeApp);

  const handlePrimaryClick = (id: AppId) => {
    setActiveApp(id);
    setMoreOpen(false);
  };

  const handleMoreItemClick = (id: AppId) => {
    setActiveApp(id);
    setMoreOpen(false);
  };

  return (
    <>
      {/*
        More overflow panel — always in DOM, opacity + pointer-events toggled.
        No display:none, no layout reflow. Fixed position above the nav bar.
      */}
      <div
        className="fixed inset-0 z-40 md:hidden"
        style={{
          opacity: moreOpen ? 1 : 0,
          pointerEvents: moreOpen ? "auto" : "none",
          visibility: moreOpen ? "visible" : "hidden",
          transition: "opacity 200ms ease",
        }}
        aria-hidden={!moreOpen}
      >
        {/* Backdrop */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: overlay backdrop dismiss */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMoreOpen(false)}
          role="presentation"
        />

        {/* More panel — fixed above the nav bar, constrained to viewport */}
        <div
          className="absolute bottom-[56px] left-0 right-0 mx-3 mb-1 rounded-2xl border border-border bg-card shadow-lg overflow-hidden"
          style={{ maxWidth: "calc(100vw - 24px)" }}
        >
          <div className="px-4 pt-3 pb-1">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground">
              More Apps
            </span>
          </div>
          <div className="grid grid-cols-3 gap-0 p-2">
            {MORE_ITEMS.map((item) => {
              const isActive = activeApp === item.id;
              const color = APP_COLORS[item.id] ?? APP_COLORS.home;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMoreItemClick(item.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 py-3 px-2 rounded-xl transition-opacity duration-200 ease min-h-[44px] min-w-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  )}
                  style={{
                    background: isActive ? `${color}22` : "transparent",
                  }}
                  data-ocid={`bottom_nav.more.${item.id}.button`}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span
                    style={{ color: isActive ? color : undefined }}
                    className={cn(!isActive && "text-muted-foreground")}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-medium",
                      !isActive && "text-muted-foreground",
                    )}
                    style={{ color: isActive ? color : undefined }}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="h-safe-area-inset-bottom" />
        </div>
      </div>

      {/* Bottom navigation bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex-shrink-0 border-t border-border bg-card"
        style={{
          height: "56px",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
        aria-label="Main navigation"
        data-ocid="bottom_nav.panel"
      >
        <div className="flex items-stretch h-full">
          {PRIMARY_ITEMS.map((item) => {
            const isActive = activeApp === item.id;
            const color = APP_COLORS[item.id] ?? APP_COLORS.home;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePrimaryClick(item.id)}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center gap-0.5 relative transition-opacity duration-200 ease min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                  !isActive && "text-muted-foreground",
                )}
                style={{ color: isActive ? color : undefined }}
                data-ocid={`bottom_nav.${item.id}.button`}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                {/* Active indicator bar at top — opacity only, fixed dimensions */}
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-full"
                  style={{
                    width: "24px",
                    height: "3px",
                    background: isActive ? color : "transparent",
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 200ms ease",
                  }}
                  aria-hidden="true"
                />
                <span>{item.icon}</span>
                <span
                  className={cn(
                    "text-[10px] font-medium",
                    !isActive && "text-muted-foreground",
                  )}
                  style={{ color: isActive ? color : undefined }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* More button */}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 relative transition-opacity duration-200 ease min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
              !(moreActive || moreOpen) && "text-muted-foreground",
            )}
            style={{
              color:
                moreActive || moreOpen
                  ? (APP_COLORS[activeApp] ?? APP_COLORS.home)
                  : undefined,
            }}
            data-ocid="bottom_nav.more.button"
            aria-label="More apps"
            aria-expanded={moreOpen}
          >
            {/* Active indicator bar for "more" — opacity only, fixed dimensions */}
            <span
              className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-full"
              style={{
                width: "24px",
                height: "3px",
                background:
                  moreActive || moreOpen
                    ? (APP_COLORS[activeApp] ?? APP_COLORS.home)
                    : "transparent",
                opacity: moreActive || moreOpen ? 1 : 0,
                transition: "opacity 200ms ease",
              }}
              aria-hidden="true"
            />
            <MoreHorizontal size={20} />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
