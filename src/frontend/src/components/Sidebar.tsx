import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderOpen,
  Home,
  MessageSquare,
  Presentation,
  Settings,
  StickyNote,
  Table2,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRole } from "../context/RoleContext";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import { useBackend } from "../hooks/useBackend";
import { APP_COLORS } from "../utils/appColors";
import { SEED_PROJECTS } from "../utils/seedData";

interface NavItem {
  id: AppId;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProject {
  id: string;
  name: string;
  color: string;
}

const HOME_ITEM: NavItem = {
  id: "home",
  label: "Home",
  icon: <Home size={15} />,
};

const CREATE_ITEMS: NavItem[] = [
  { id: "documents", label: "Documents", icon: <FileText size={15} /> },
  { id: "sheets", label: "Sheets", icon: <Table2 size={15} /> },
  {
    id: "presentations",
    label: "Presentations",
    icon: <Presentation size={15} />,
  },
  { id: "notes", label: "Notes", icon: <StickyNote size={15} /> },
];

const COLLABORATE_ITEMS: NavItem[] = [
  { id: "tasks", label: "Tasks", icon: <CheckSquare size={15} /> },
  { id: "calendar", label: "Calendar", icon: <Calendar size={15} /> },
  { id: "chat", label: "Chat", icon: <MessageSquare size={15} /> },
];

const PROJECTS_ITEM: NavItem = {
  id: "projects",
  label: "Projects",
  icon: <FolderOpen size={15} />,
};

const PROJECT_SUB_ITEMS: { id: AppId; label: string; icon: React.ReactNode }[] =
  [
    { id: "tasks", label: "Tasks", icon: <CheckSquare size={12} /> },
    { id: "documents", label: "Docs", icon: <FileText size={12} /> },
    { id: "notes", label: "Notes", icon: <StickyNote size={12} /> },
  ];

// Sidebar uses CSS var tokens — all colors are from the sidebar-* token layer
// defined in index.css. No raw oklch() strings in component logic below,
// except for app-specific accent colors imported from appColors.ts.

function NavButton({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const { activeApp, setActiveApp, setActiveProjectId } = useWorkspace();
  const isActive = activeApp === item.id;
  const color = APP_COLORS[item.id] ?? APP_COLORS.home;
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    setActiveApp(item.id);
    if (item.id === "projects") {
      setActiveProjectId(null);
    }
  };

  const btn = (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "flex items-center w-full py-[7px] rounded-lg relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        // IMPORTANT: expanded mode MUST be justify-start — never justify-center
        collapsed
          ? "flex-col justify-center px-0"
          : "flex-row justify-start items-center gap-2.5 px-2.5 text-left",
      )}
      aria-current={isActive ? "page" : undefined}
      style={{
        background: isActive
          ? `${color}1A`
          : hovered
            ? "rgba(255,255,255,0.07)"
            : "transparent",
        transition: "background 150ms ease",
      }}
      data-ocid={`sidebar.${item.id}.link`}
    >
      {/* Left accent bar for active state */}
      {isActive && !collapsed && (
        <span
          className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full"
          style={{ background: color }}
        />
      )}
      <span
        className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center"
        style={{ color: isActive ? color : "rgba(255,255,255,0.5)" }}
      >
        {item.icon}
      </span>
      {!collapsed && (
        <span
          className="text-body-sm font-medium truncate flex-1"
          style={{
            color: isActive
              ? "rgba(255,255,255,0.95)"
              : "rgba(255,255,255,0.55)",
          }}
        >
          {item.label}
        </span>
      )}
    </button>
  );

  if (collapsed) {
    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>{btn}</TooltipTrigger>
          <TooltipContent side="right" className="text-xs">
            {item.label}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return btn;
}

function GroupLabel({ label }: { label: string }) {
  return (
    <div
      className="px-2.5 pt-4 pb-1.5 text-label font-semibold tracking-widest uppercase"
      style={{ color: "rgba(255,255,255,0.25)" }}
    >
      {label}
    </div>
  );
}

function CollapsedDivider() {
  return (
    <div
      className="my-2 mx-1.5 h-px"
      style={{ background: "rgba(255,255,255,0.08)" }}
    />
  );
}

export default function Sidebar() {
  const {
    sidebarCollapsed,
    setSidebarCollapsed,
    setSettingsPanelOpen,
    activeApp,
    setActiveApp,
    activeProjectId,
    setActiveProjectId,
  } = useWorkspace();
  const { canAccessSettings } = useRole();
  const { backend: actor, isFetching } = useBackend();
  const collapsed = sidebarCollapsed;
  const [settingsHovered, setSettingsHovered] = useState(false);
  const [sidebarProjects, setSidebarProjects] = useState<SidebarProject[]>([]);

  // Load projects for sidebar
  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor!.getProjects();
        if (!cancelled) {
          const mapped: SidebarProject[] =
            result.length > 0
              ? result.map((p) => ({ id: p.id, name: p.name, color: p.color }))
              : SEED_PROJECTS.map((p) => ({
                  id: p.id,
                  name: p.name,
                  color: p.color,
                }));
          setSidebarProjects(mapped);
        }
      } catch {
        // fallback to seed
        if (!cancelled) {
          setSidebarProjects(
            SEED_PROJECTS.map((p) => ({
              id: p.id,
              name: p.name,
              color: p.color,
            })),
          );
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching]);

  const activeProject = activeProjectId
    ? (sidebarProjects.find((p) => p.id === activeProjectId) ?? null)
    : null;

  return (
    <div
      className="h-full flex flex-col border-r select-none"
      style={{
        background: "oklch(0.22 0.018 264)",
        borderColor: "oklch(0.28 0.02 264)",
        width: collapsed ? "46px" : "200px",
        flexShrink: 0,
      }}
    >
      {/* Header: logo + collapse/expand chevron */}
      <div
        className="border-b flex-shrink-0"
        style={{ borderColor: "oklch(0.28 0.02 264)", height: "57px" }}
      >
        <div
          className={cn(
            "flex items-center h-full",
            collapsed ? "justify-center px-0" : "justify-start gap-2.5 px-2.5",
          )}
        >
          {collapsed ? (
            /* Collapsed: show a prominent expand button with visible border so users know it's clickable */
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed(false)}
                    className="w-[30px] h-[30px] flex items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 cursor-pointer"
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      transition:
                        "background 150ms ease, color 150ms ease, border-color 150ms ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(255,255,255,0.15)";
                      el.style.color = "rgba(255,255,255,0.95)";
                      el.style.borderColor = "rgba(255,255,255,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(255,255,255,0.08)";
                      el.style.color = "rgba(255,255,255,0.7)";
                      el.style.borderColor = "rgba(255,255,255,0.15)";
                    }}
                    data-ocid="sidebar.expand.toggle"
                    aria-label="Expand sidebar"
                    aria-expanded={false}
                  >
                    <ChevronRight size={15} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="text-xs font-medium">
                  Expand sidebar
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            /* Expanded: logo mark + label + ChevronLeft collapse button */
            <>
              {/* Logo mark — decorative only when expanded */}
              <div
                className="w-[22px] h-[22px] rounded-md flex-shrink-0 flex items-center justify-center"
                style={{ background: APP_COLORS.home }}
                aria-hidden="true"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 11 11"
                  fill="none"
                  role="img"
                  aria-label="TeamWorks logo"
                >
                  <rect
                    x="1"
                    y="1"
                    width="3.5"
                    height="3.5"
                    rx="0.8"
                    fill="white"
                  />
                  <rect
                    x="6"
                    y="1"
                    width="3.5"
                    height="3.5"
                    rx="0.8"
                    fill="white"
                    fillOpacity="0.7"
                  />
                  <rect
                    x="1"
                    y="6"
                    width="3.5"
                    height="3.5"
                    rx="0.8"
                    fill="white"
                    fillOpacity="0.7"
                  />
                  <rect
                    x="6"
                    y="6"
                    width="3.5"
                    height="3.5"
                    rx="0.8"
                    fill="white"
                    fillOpacity="0.5"
                  />
                </svg>
              </div>

              <span className="font-semibold text-white text-body-sm tracking-tight truncate flex-1">
                TeamWorks
              </span>

              <TooltipProvider delayDuration={400}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => setSidebarCollapsed(true)}
                      className="w-[22px] h-[22px] flex items-center justify-center rounded-md flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                      style={{
                        color: "rgba(255,255,255,0.3)",
                        transition: "background 150ms ease, color 150ms ease",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.7)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "transparent";
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(255,255,255,0.3)";
                      }}
                      data-ocid="sidebar.collapse.toggle"
                      aria-label="Collapse sidebar"
                      aria-expanded={true}
                    >
                      <ChevronLeft size={14} />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="text-xs">
                    Collapse sidebar
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </>
          )}
        </div>
      </div>

      {/* Scrollable nav region */}
      <nav
        className="flex-1 overflow-y-auto overflow-x-hidden py-2"
        style={{
          paddingLeft: collapsed ? 0 : "2px",
          paddingRight: collapsed ? 0 : "2px",
        }}
      >
        <NavButton item={HOME_ITEM} collapsed={collapsed} />

        {!collapsed ? <GroupLabel label="Create" /> : <CollapsedDivider />}
        {CREATE_ITEMS.map((item) => (
          <NavButton key={item.id} item={item} collapsed={collapsed} />
        ))}

        {!collapsed ? <GroupLabel label="Collaborate" /> : <CollapsedDivider />}
        {COLLABORATE_ITEMS.map((item) => (
          <NavButton key={item.id} item={item} collapsed={collapsed} />
        ))}

        {!collapsed ? <GroupLabel label="Projects" /> : <CollapsedDivider />}
        <NavButton item={PROJECTS_ITEM} collapsed={collapsed} />

        {/* Project sub-nav — inline, opacity-fade only, no height animation = no layout shift */}
        {!collapsed && (
          <div
            aria-label={
              activeProject
                ? `${activeProject.name} sub-navigation`
                : "Project sub-navigation"
            }
            style={{
              opacity: activeProject ? 1 : 0,
              visibility: activeProject ? "visible" : "hidden",
              pointerEvents: activeProject ? "auto" : "none",
              transition: "opacity 200ms ease",
            }}
          >
            {sidebarProjects.map((proj) => (
              <div
                key={proj.id}
                style={{
                  overflow: "hidden",
                  maxHeight: activeProjectId === proj.id ? "300px" : "0px",
                }}
              >
                <div
                  style={{
                    opacity: activeProjectId === proj.id ? 1 : 0,
                    transition: "opacity 200ms ease",
                    pointerEvents:
                      activeProjectId === proj.id ? "auto" : "none",
                  }}
                >
                  <div
                    className="ml-3 pl-3 border-l mt-1 mb-1"
                    style={{ borderColor: `${proj.color}40` }}
                  >
                    {PROJECT_SUB_ITEMS.map((sub) => {
                      const isActive = activeApp === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setActiveApp(sub.id);
                            setActiveProjectId(proj.id);
                          }}
                          className="flex items-center gap-2 w-full py-1.5 px-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                          aria-label={`${sub.label} for ${proj.name}`}
                          aria-current={isActive ? "page" : undefined}
                          style={{
                            color: isActive
                              ? "rgba(255,255,255,0.9)"
                              : "rgba(255,255,255,0.4)",
                            background: isActive
                              ? `${proj.color}22`
                              : "transparent",
                            transition: "background 150ms ease",
                          }}
                          data-ocid={`sidebar.project_sub.${sub.id}.link`}
                        >
                          <span
                            style={{ color: isActive ? proj.color : undefined }}
                          >
                            {sub.icon}
                          </span>
                          <span className="text-[12px] font-medium">
                            {sub.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Bottom rail */}
      <div
        className="flex-shrink-0 border-t py-2 flex flex-col gap-0.5"
        style={{ borderColor: "oklch(0.28 0.02 264)" }}
      >
        <NavButton
          item={{ id: "people", label: "People", icon: <Users size={15} /> }}
          collapsed={collapsed}
        />

        {canAccessSettings && (
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setSettingsPanelOpen(true)}
                  onMouseEnter={() => setSettingsHovered(true)}
                  onMouseLeave={() => setSettingsHovered(false)}
                  className={cn(
                    "flex items-center w-full py-[7px] rounded-lg",
                    collapsed
                      ? "justify-center px-0"
                      : "justify-start gap-2.5 px-2.5",
                  )}
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    background: settingsHovered
                      ? "rgba(255,255,255,0.07)"
                      : "transparent",
                    transition: "background 150ms ease",
                  }}
                  data-ocid="sidebar.settings.button"
                >
                  <span className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center">
                    <Settings size={15} />
                  </span>
                  {!collapsed && (
                    <span className="text-body-sm font-medium">Settings</span>
                  )}
                </button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right" className="text-xs">
                  Settings
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  );
}
