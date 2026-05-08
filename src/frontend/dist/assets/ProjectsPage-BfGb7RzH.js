import { j as jsxRuntimeExports, b as cn, i as useRole, d as useWorkspace, u as useBackend, l as useToast, k as useIsMobile, r as reactExports, o as Plus, X, E as EmptyState, G as FolderOpen, Q as ChevronRight, U as Users, y as AUTHOR_COLORS, a7 as PROJECT_SEED_COLORS, t as toastMessage, F as FileText, T as Table2, P as Presentation, g as SquareCheckBig, C as Calendar, f as StickyNote } from "./index-DOQ1pHde.js";
import { B as BadgeChip } from "./BadgeChip-BHd3gXxn.js";
import { g as getInitials } from "./text-B-_b0Spy.js";
import { C as Check } from "./check-B-Ahkoux.js";
import { C as ChevronDown } from "./chevron-down-FZocYHye.js";
function SectionHeader({
  title,
  subtitle,
  actions,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-start justify-between gap-4 flex-shrink-0",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-body-md font-semibold text-foreground leading-tight", children: title }),
          subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-caption text-muted-foreground mt-0.5", children: subtitle })
        ] }),
        actions && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-shrink-0 [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-primary [&_button]:focus-visible:ring-offset-2 [&_button]:disabled:opacity-50 [&_button]:disabled:cursor-not-allowed", children: actions })
      ]
    }
  );
}
function ProjectsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[280px] flex-shrink-0 border-r border-border bg-card py-2", children: ["p1", "p2", "p3", "p4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 px-4 py-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-muted animate-pulse flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 rounded bg-muted animate-pulse flex-1" })
    ] }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-muted animate-pulse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-40 rounded bg-muted animate-pulse mb-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-56 rounded bg-muted animate-pulse" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-20 rounded bg-muted animate-pulse mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted animate-pulse" })
      ] }),
      ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-card rounded-xl border border-border mb-3 p-4",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-24 rounded bg-muted animate-pulse" })
        },
        k
      ))
    ] })
  ] });
}
function buildSections(tasks, docs, notes, sheets, presentations, calendarEvents, projectId) {
  const projectTasks = tasks.filter((t) => !projectId || t.projectId === projectId).map((t) => ({
    id: t.id,
    title: t.title,
    meta: t.priority,
    priority: t.priority
  }));
  const projectDocs = docs.filter((d) => !projectId || d.projectId === projectId).map((d) => ({ id: d.id, title: d.title, meta: d.updatedAt }));
  const projectNotes = notes.filter((n) => !projectId || n.projectId === projectId).map((n) => ({ id: n.id, title: n.title, meta: n.updatedAt }));
  const projectSheets = sheets.filter((s) => !projectId || s.projectId === projectId).map((s) => ({ id: s.id, title: s.title, meta: s.updatedAt }));
  const projectPresentations = presentations.filter((p) => !projectId || p.projectId === projectId).map((p) => ({ id: p.id, title: p.title, meta: p.updatedAt }));
  const projectEvents = calendarEvents.filter((e) => !projectId || e.projectId === projectId).map((e) => ({ id: e.id, title: e.title, meta: e.date }));
  return [
    {
      id: "documents",
      label: "Documents",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 }),
      accentClass: "text-blue-500",
      items: projectDocs
    },
    {
      id: "sheets",
      label: "Sheets",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 13 }),
      accentClass: "text-emerald-500",
      items: projectSheets
    },
    {
      id: "presentations",
      label: "Presentations",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 13 }),
      accentClass: "text-orange-500",
      items: projectPresentations
    },
    {
      id: "tasks",
      label: "Tasks",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 13 }),
      accentClass: "text-red-500",
      items: projectTasks
    },
    {
      id: "calendar",
      label: "Calendar",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 13 }),
      accentClass: "text-sky-500",
      items: projectEvents
    },
    {
      id: "notes",
      label: "Notes",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(StickyNote, { size: 13 }),
      accentClass: "text-yellow-500",
      items: projectNotes
    }
  ];
}
const SEED_PROJECTS = [
  {
    id: "proj-1",
    name: "Product Launch",
    description: "Q2 product launch for the core platform",
    color: PROJECT_SEED_COLORS[0],
    progress: 65,
    dueDate: "Apr 30, 2026"
  },
  {
    id: "proj-2",
    name: "Design System",
    description: "Unified component library and brand guidelines",
    color: PROJECT_SEED_COLORS[1],
    progress: 40,
    dueDate: "May 15, 2026"
  },
  {
    id: "proj-3",
    name: "Q2 Planning",
    description: "Strategic objectives and quarterly roadmap",
    color: PROJECT_SEED_COLORS[2],
    progress: 20,
    dueDate: "Apr 10, 2026"
  },
  {
    id: "proj-shared",
    name: "Shared",
    description: "Team guidelines, templates, and reference documents",
    color: PROJECT_SEED_COLORS[3],
    progress: 80,
    dueDate: "Ongoing"
  }
];
const ROLE_OPTIONS = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" }
];
const TEAM_MEMBERS = [
  { id: "m-1", name: "You", colorIndex: 0, isYou: true, projectRoles: {} },
  {
    id: "m-2",
    name: "Alex Chen",
    colorIndex: 1,
    isYou: false,
    projectRoles: {
      "proj-1": "owner",
      "proj-2": "admin",
      "proj-3": "admin",
      "proj-shared": "admin"
    }
  },
  {
    id: "m-3",
    name: "Jordan Lee",
    colorIndex: 2,
    isYou: false,
    projectRoles: {
      "proj-1": "member",
      "proj-2": "owner",
      "proj-3": "member",
      "proj-shared": "member"
    }
  },
  {
    id: "m-4",
    name: "Sam Rivera",
    colorIndex: 3,
    isYou: false,
    projectRoles: {
      "proj-1": "viewer",
      "proj-2": "member",
      "proj-3": "owner",
      "proj-shared": "viewer"
    }
  }
];
const PRIORITY_BADGE_VARIANT = {
  high: "priority-high",
  medium: "priority-medium",
  low: "priority-low"
};
function ProjectsPage() {
  const { canEdit, canManagePeople } = useRole();
  const { setActiveApp, setActiveProjectId, projectRoles, setProjectRole } = useWorkspace();
  const { backend: actor, isFetching } = useBackend();
  const toast = useToast();
  const isMobile = useIsMobile();
  const [projects, setProjects] = reactExports.useState([]);
  const [tasks, setTasks] = reactExports.useState([]);
  const [docs, setDocs] = reactExports.useState([]);
  const [notes, setNotes] = reactExports.useState([]);
  const [sheets, setSheets] = reactExports.useState([]);
  const [presentations, setPresentations] = reactExports.useState([]);
  const [calendarEvents, setCalendarEvents] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [selected, setSelected] = reactExports.useState(null);
  const [collapsedSections, setCollapsedSections] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [progressMap, setProgressMap] = reactExports.useState(
    /* @__PURE__ */ new Map()
  );
  const [creatingProject, setCreatingProject] = reactExports.useState(false);
  const [newProjectName, setNewProjectName] = reactExports.useState("");
  const newProjectInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [
          backendProjects,
          backendTasks,
          backendDocs,
          backendNotes,
          backendSheets,
          backendPresentations,
          backendCalendarEvents
        ] = await Promise.all([
          actor.getProjects(),
          actor.getTasks(),
          actor.getDocuments(),
          actor.getNotes(),
          actor.getSheets(),
          actor.getPresentations(),
          actor.getCalendarEvents()
        ]);
        if (!cancelled) {
          const enrichedProjects = backendProjects.length > 0 ? backendProjects.map((p) => ({
            ...p,
            progress: Number(p.progress)
          })) : SEED_PROJECTS;
          setProjects(enrichedProjects);
          setTasks(backendTasks);
          setDocs(backendDocs);
          setNotes(backendNotes);
          setSheets(backendSheets);
          setPresentations(backendPresentations);
          setCalendarEvents(backendCalendarEvents);
          setSelected(enrichedProjects[0] ?? null);
          const pMap = /* @__PURE__ */ new Map();
          await Promise.all(
            enrichedProjects.map(async (p) => {
              try {
                const pct = await actor.calculateProjectProgress(p.id);
                pMap.set(p.id, Number(pct));
              } catch {
                const projTasks = backendTasks.filter(
                  (t) => t.projectId === p.id
                );
                const total = projTasks.length;
                const done = projTasks.filter(
                  (t) => t.status === "done"
                ).length;
                pMap.set(
                  p.id,
                  total > 0 ? Math.round(done / total * 100) : p.progress
                );
              }
            })
          );
          if (!cancelled) setProgressMap(pMap);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load projects"), {
          category: "polling-projects"
        });
        if (!cancelled) {
          setProjects(SEED_PROJECTS);
          setSelected(SEED_PROJECTS[0] ?? null);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  reactExports.useEffect(() => {
    if (creatingProject) {
      setTimeout(() => {
        var _a;
        return (_a = newProjectInputRef.current) == null ? void 0 : _a.focus();
      }, 50);
    }
  }, [creatingProject]);
  const handleSelectProject = (project) => {
    setSelected(project);
    setActiveProjectId(project.id);
  };
  const toggleSection = (sectionId) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };
  const handleCreateProject = async () => {
    const name = newProjectName.trim();
    if (!name || !actor) return;
    const newProject = {
      id: `proj-${Date.now()}`,
      name,
      description: "",
      color: PROJECT_SEED_COLORS[0],
      progress: 0,
      dueDate: "TBD"
    };
    setProjects((prev) => [newProject, ...prev]);
    setProgressMap((prev) => {
      const next = new Map(prev);
      next.set(newProject.id, 0);
      return next;
    });
    setCreatingProject(false);
    setNewProjectName("");
    setSelected(newProject);
    setActiveProjectId(newProject.id);
    try {
      await actor.createProject({
        id: newProject.id,
        name: newProject.name,
        description: newProject.description,
        color: newProject.color,
        progress: BigInt(newProject.progress),
        dueDate: newProject.dueDate
      });
    } catch (err) {
      toast.error(toastMessage(err, "create project"));
    }
  };
  const cancelCreatingProject = () => {
    setCreatingProject(false);
    setNewProjectName("");
  };
  const sections = selected ? buildSections(
    tasks,
    docs,
    notes,
    sheets,
    presentations,
    calendarEvents,
    selected.id
  ) : [];
  const getProjectProgress = (projectId) => {
    if (progressMap.has(projectId)) return progressMap.get(projectId);
    const projTasks = tasks.filter((t) => t.projectId === projectId);
    const total = projTasks.length;
    const done = projTasks.filter((t) => t.status === "done").length;
    return total > 0 ? Math.round(done / total * 100) : 0;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
    canEdit && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end px-6 py-2 border-b border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setCreatingProject(true),
        className: "h-8 px-3 rounded-lg text-[13px] font-medium flex items-center gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150",
        "data-ocid": "projects.new.button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
          " New Project"
        ]
      }
    ) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectsSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "flex-shrink-0 flex flex-col border-r border-border bg-card",
            isMobile && selected ? "hidden" : isMobile ? "w-full" : "w-[280px]"
          ),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `collapsible-grid${creatingProject ? " is-open" : ""}`,
                "data-ocid": "projects.new_project.panel",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "collapsible-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-2 flex items-center gap-1.5 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: newProjectInputRef,
                      value: newProjectName,
                      onChange: (e) => setNewProjectName(e.target.value),
                      onKeyDown: (e) => {
                        if (e.key === "Enter") handleCreateProject();
                        if (e.key === "Escape") cancelCreatingProject();
                      },
                      placeholder: "Project name",
                      className: "flex-1 h-7 px-2 text-[13px] border border-border rounded-md outline-none focus:border-primary/50 bg-background",
                      "data-ocid": "projects.new_project.input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: handleCreateProject,
                      disabled: !newProjectName.trim(),
                      className: "w-7 h-7 rounded-md flex items-center justify-center bg-primary text-primary-foreground disabled:opacity-40 transition-colors duration-150",
                      "data-ocid": "projects.new_project.confirm_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: cancelCreatingProject,
                      className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors duration-150",
                      "data-ocid": "projects.new_project.cancel_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                    }
                  )
                ] }) }) })
              }
            ),
            projects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { size: 18 }),
                heading: "No projects yet",
                subtext: "Create your first project to get started.",
                "data-ocid": "projects.list.empty_state"
              }
            ) : projects.map((project, idx) => {
              const myRole = projectRoles[project.id];
              const isActive = (selected == null ? void 0 : selected.id) === project.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleSelectProject(project),
                  className: cn(
                    "w-full text-left flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 transition-colors duration-150",
                    // Active project: left accent bar (3px primary)
                    isActive ? "bg-accent border-l-[3px] border-l-primary" : "hover:bg-accent border-l-[3px] border-l-transparent"
                  ),
                  "data-ocid": `projects.project.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "w-2.5 h-2.5 rounded-full flex-shrink-0",
                        style: { background: project.color }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-semibold text-foreground truncate", children: project.name }),
                    project.dueDate && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto flex-shrink-0", children: project.dueDate }),
                    myRole && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      BadgeChip,
                      {
                        variant: `role-${myRole}`,
                        children: myRole.charAt(0).toUpperCase() + myRole.slice(1)
                      }
                    )
                  ]
                },
                project.id
              );
            }),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setCreatingProject(true),
                className: "w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-150",
                "data-ocid": "projects.new_project.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[13px]", children: "New Project" })
                ]
              }
            )
          ] })
        }
      ),
      selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: cn(
            "flex flex-col h-full overflow-y-auto flex-1",
            isMobile ? "w-full" : ""
          ),
          children: [
            isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 px-4 py-3 border-b border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelected(null),
                className: "flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150",
                "data-ocid": "projects.mobile_back.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, className: "rotate-180" }),
                  "Projects"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 flex flex-col gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-5 flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg flex items-center justify-center bg-muted flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { size: 16, className: "text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: selected.name }),
                    selected.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: selected.description })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Progress" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground", children: [
                      getProjectProgress(selected.id),
                      "%"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "bg-primary h-full",
                      style: {
                        width: `${getProjectProgress(selected.id)}%`
                      }
                    }
                  ) }),
                  (() => {
                    const total = tasks.filter(
                      (t) => t.projectId === selected.id
                    ).length;
                    const done = tasks.filter(
                      (t) => t.projectId === selected.id && t.status === "done"
                    ).length;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                      total > 0 ? `${done} of ${total} tasks done · ` : "",
                      "Due ",
                      selected.dueDate
                    ] });
                  })()
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-lg p-4",
                  "data-ocid": "projects.team_access.card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13, className: "text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Team Access" }),
                      canManagePeople && /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeChip, { variant: "role-admin", className: "ml-auto", children: "Can manage" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1", children: TEAM_MEMBERS.map((member, idx) => {
                      const memberRole = member.isYou ? projectRoles[selected.id] ?? "member" : member.projectRoles[selected.id] ?? "member";
                      const avatarColor = AUTHOR_COLORS[member.colorIndex % AUTHOR_COLORS.length];
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-3 py-1.5",
                          "data-ocid": `projects.team_access.item.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "w-6 h-6 rounded-full flex items-center justify-center text-white font-semibold text-[10px] flex-shrink-0",
                                style: { background: avatarColor },
                                children: getInitials(member.name)
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 text-sm text-foreground", children: [
                              member.name,
                              member.isYou && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-[10px] px-1 py-0.5 rounded bg-muted text-muted-foreground font-normal", children: "You" })
                            ] }),
                            canManagePeople && member.isYou ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "select",
                              {
                                value: memberRole,
                                onChange: (e) => setProjectRole(
                                  selected.id,
                                  e.target.value
                                ),
                                className: "text-xs px-2 py-1 rounded-md border border-border bg-background text-foreground outline-none cursor-pointer transition-colors duration-150 hover:border-primary/50",
                                "data-ocid": "projects.team_access.your_role.select",
                                children: ROLE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                              }
                            ) : (
                              // All role badges use BadgeChip with role-* variant
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                BadgeChip,
                                {
                                  variant: `role-${memberRole}`,
                                  children: memberRole.charAt(0).toUpperCase() + memberRole.slice(1)
                                }
                              )
                            )
                          ]
                        },
                        member.id
                      );
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SectionHeader,
                  {
                    title: "Project Content",
                    subtitle: `All files and tasks in ${selected.name}`
                  }
                ),
                sections.map((section) => {
                  const isCollapsed = collapsedSections.has(section.id);
                  const shownItems = section.items.slice(0, 3);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card rounded-lg border border-border overflow-hidden",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            onClick: () => toggleSection(section.id),
                            className: "w-full flex items-center gap-2 px-3 py-2.5 hover:bg-accent transition-colors duration-150",
                            "data-ocid": `projects.section.${section.id}.toggle`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: section.accentClass, children: section.icon }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: section.label }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full", children: section.items.length }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-muted-foreground", children: isCollapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 13 }) })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `collapsible-grid border-t border-border${!isCollapsed ? " is-open" : ""}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "collapsible-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                style: {
                                  pointerEvents: isCollapsed ? "none" : "auto"
                                },
                                children: shownItems.length === 0 ? (
                                  // Empty state component for each section
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    EmptyState,
                                    {
                                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: section.accentClass, children: section.icon }),
                                      heading: `No ${section.label.toLowerCase()} yet`,
                                      subtext: `Add ${section.label.toLowerCase()} to this project`,
                                      className: "py-6",
                                      "data-ocid": `projects.section.${section.id}.empty_state`
                                    }
                                  )
                                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                  shownItems.map((item, iIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => {
                                        setActiveApp(section.id);
                                        if (selected)
                                          setActiveProjectId(selected.id);
                                      },
                                      className: cn(
                                        // clear cursor-pointer, hover:bg-accent transition
                                        "w-full flex items-center gap-2 px-3 py-2 hover:bg-accent cursor-pointer transition-colors duration-150 text-sm",
                                        iIdx < shownItems.length - 1 ? "border-b border-border" : ""
                                      ),
                                      "data-ocid": `projects.section.${section.id}.item.${iIdx + 1}`,
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-foreground text-sm truncate text-left", children: item.title }),
                                        item.priority ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          BadgeChip,
                                          {
                                            variant: PRIORITY_BADGE_VARIANT[item.priority],
                                            children: item.priority
                                          }
                                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0 truncate max-w-[80px]", children: item.meta })
                                      ]
                                    },
                                    item.id
                                  )),
                                  section.items.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "button",
                                    {
                                      type: "button",
                                      className: "text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150",
                                      onClick: () => {
                                        setActiveApp(section.id);
                                        if (selected)
                                          setActiveProjectId(selected.id);
                                      },
                                      children: [
                                        "+",
                                        section.items.length - 3,
                                        " more"
                                      ]
                                    }
                                  ) })
                                ] })
                              }
                            ) })
                          }
                        )
                      ]
                    },
                    section.id
                  );
                })
              ] })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "flex-1 flex flex-col items-center justify-center",
            isMobile ? "hidden" : ""
          ),
          "data-ocid": "projects.detail.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { size: 18 }),
              heading: "Select a project",
              subtext: "Choose a project from the list to view details."
            }
          )
        }
      )
    ] })
  ] });
}
export {
  ProjectsPage as default
};
