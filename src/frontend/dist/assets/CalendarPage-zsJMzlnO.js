import { r as reactExports, h as useEffectiveRole, u as useBackend, d as useWorkspace, l as useToast, k as useIsMobile, j as jsxRuntimeExports, o as Plus, R as ReadOnlyBanner, b as cn, X, N as EVENT_COLORS, t as toastMessage, O as ChevronLeft, Q as ChevronRight } from "./index-DOQ1pHde.js";
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
const HOURS = Array.from({ length: 16 }, (_, i) => i + 7);
const RECUR_OPTIONS = [
  { value: "none", label: "None" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" }
];
const INITIAL_EVENTS = [
  {
    id: "ev-1",
    projectId: "",
    title: "Design Review",
    date: "2026-04-07",
    startTime: "10:00",
    endTime: "11:00",
    description: "Review Q2 design system updates.",
    reminder: "15min",
    color: "oklch(0.54 0.22 290)",
    recurring: "none",
    allDay: false,
    time: "10:00"
  },
  {
    id: "ev-2",
    projectId: "",
    title: "Sprint Planning",
    date: "2026-04-08",
    startTime: "09:00",
    endTime: "10:30",
    description: "Plan Sprint 13 objectives.",
    reminder: "1hour",
    color: "oklch(0.52 0.18 250)",
    recurring: "none",
    allDay: false,
    time: "09:00"
  },
  {
    id: "ev-3",
    projectId: "",
    title: "All-hands Meeting",
    date: "2026-04-15",
    startTime: "14:00",
    endTime: "",
    description: "",
    reminder: "none",
    color: "oklch(0.55 0.19 160)",
    recurring: "none",
    allDay: false,
    time: "14:00"
  },
  {
    id: "ev-4",
    projectId: "",
    title: "Investor Demo",
    date: "2026-04-22",
    startTime: "11:00",
    endTime: "",
    description: "",
    reminder: "none",
    color: "oklch(0.62 0.22 35)",
    recurring: "none",
    allDay: false,
    time: "11:00"
  },
  {
    id: "ev-5",
    projectId: "",
    title: "Q2 Retrospective",
    date: "2026-04-30",
    startTime: "15:00",
    endTime: "",
    description: "",
    reminder: "none",
    color: "oklch(0.58 0.24 12)",
    recurring: "none",
    allDay: false,
    time: "15:00"
  },
  {
    id: "ev-6",
    projectId: "",
    title: "Weekly Standup",
    date: "2026-04-06",
    startTime: "09:30",
    endTime: "",
    description: "",
    reminder: "none",
    color: "oklch(0.52 0.18 250)",
    recurring: "weekly",
    allDay: false,
    time: "09:30",
    recurringGroupId: "rg-standup"
  }
];
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}
function todayIso() {
  const now = /* @__PURE__ */ new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function isoToDate(iso) {
  return /* @__PURE__ */ new Date(`${iso}T00:00:00`);
}
function dateToIso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function addDays(iso, n) {
  const d = isoToDate(iso);
  d.setDate(d.getDate() + n);
  return dateToIso(d);
}
function addMonths(iso, n) {
  const d = isoToDate(iso);
  d.setMonth(d.getMonth() + n);
  return dateToIso(d);
}
function getWeekStart(iso) {
  const d = isoToDate(iso);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  return dateToIso(d);
}
function formatHour(h) {
  if (h === 12) return "12 PM";
  if (h > 12) return `${h - 12} PM`;
  return `${h} AM`;
}
function formatTime12(time) {
  if (!time) return "";
  const parts = time.split(":");
  const h = Number.parseInt(parts[0], 10);
  const m = parts[1] ?? "00";
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${m} ${suffix}`;
}
function generateRecurringOccurrences(base, recurType, groupId, endDate) {
  const occurrences = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    let date = base.date;
    if (recurType === "daily") date = addDays(base.date, i);
    else if (recurType === "weekly") date = addDays(base.date, i * 7);
    else if (recurType === "monthly") date = addMonths(base.date, i);
    if (endDate && date > endDate) break;
    occurrences.push({
      ...base,
      id: i === 0 ? base.id : `${base.id}-r${i}`,
      date,
      recurring: recurType,
      recurringGroupId: groupId,
      endDate
    });
  }
  return occurrences;
}
function CalendarSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1 mb-1", children: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-6 rounded bg-muted animate-pulse" }) }, d)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: Array.from({ length: 35 }, (_, i) => `cell-${i}`).map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "h-20 rounded-lg border border-border bg-card p-1",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-5 rounded bg-muted animate-pulse mb-1" }),
          i % 5 === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 rounded bg-muted animate-pulse opacity-60" })
        ]
      },
      key
    )) })
  ] });
}
const EMPTY_FORM = {
  title: "",
  date: "",
  time: "",
  endTime: "",
  endDate: "",
  description: "",
  reminder: "none",
  color: "oklch(0.52 0.18 250)",
  recurring: "none",
  editScope: "this",
  confirmDelete: false
};
function toBackendEvent(e, creatorUserId = "") {
  return {
    id: e.id,
    projectId: e.projectId,
    title: e.title,
    date: e.date,
    startTime: e.time ?? e.startTime ?? "",
    endTime: e.endTime ?? "",
    endDate: e.endDate ?? void 0,
    description: e.description ?? "",
    color: e.color,
    recurring: e.recurring ?? "none",
    reminder: e.reminder ?? "none",
    allDay: e.allDay ?? false,
    creatorUserId
  };
}
function ViewToggle({
  view,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex gap-1 bg-muted p-0.5 rounded-lg",
      "data-ocid": "calendar.view.toggle",
      children: ["month", "week", "day"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange(v),
          className: cn(
            "px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 capitalize",
            view === v ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          ),
          "data-ocid": `calendar.${v}.tab`,
          children: v.charAt(0).toUpperCase() + v.slice(1)
        },
        v
      ))
    }
  );
}
function GridNavHeader({
  label,
  onPrev,
  onNext,
  prevOcid,
  nextOcid,
  prevLabel,
  nextLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3.5 border-b border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onPrev,
        className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        "data-ocid": prevOcid,
        "aria-label": prevLabel ?? "Previous",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "font-semibold text-[14px] text-foreground",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onNext,
        className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
        "data-ocid": nextOcid,
        "aria-label": nextLabel ?? "Next",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
      }
    )
  ] });
}
function EventChip({
  ev,
  onClick,
  ocid
}) {
  const timeStr = ev.time ?? ev.startTime;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "w-full text-left text-xs px-1.5 py-0.5 rounded text-white font-medium truncate cursor-pointer hover:opacity-90 transition-opacity duration-150 mb-0.5",
      style: { background: ev.color },
      onClick,
      "data-ocid": ocid,
      children: [
        ev.reminder && ev.reminder !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-0.5 text-[10px]", children: "🔔" }),
        timeStr && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80 mr-1 text-[10px]", children: formatTime12(timeStr) }),
        ev.title,
        ev.recurringGroupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70 ml-1", children: "↻" })
      ]
    }
  );
}
function CalendarPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const isMobile = useIsMobile();
  const now = /* @__PURE__ */ new Date();
  const todayStr = todayIso();
  const [view, setView] = reactExports.useState("month");
  const [year, setYear] = reactExports.useState(now.getFullYear());
  const [month, setMonth] = reactExports.useState(now.getMonth());
  const [anchor, setAnchor] = reactExports.useState(todayStr);
  const [events, setEvents] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [form, setForm] = reactExports.useState({
    open: false,
    mode: "create",
    ...EMPTY_FORM
  });
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor.getCalendarEvents();
        if (!cancelled) {
          const enriched = result.map((e) => ({
            id: e.id,
            projectId: e.projectId,
            title: e.title,
            date: e.date,
            startTime: e.startTime,
            endTime: e.endTime || void 0,
            endDate: e.endDate || void 0,
            description: e.description || void 0,
            color: e.color,
            recurring: e.recurring,
            reminder: e.reminder || void 0,
            allDay: e.allDay,
            time: e.startTime || void 0
          }));
          setEvents(enriched.length > 0 ? enriched : INITIAL_EVENTS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load calendar events"), {
          category: "polling-calendar"
        });
        if (!cancelled) {
          setEvents(INITIAL_EVENTS);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  const prevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else setMonth((m) => m + 1);
  };
  const goToday = () => {
    setYear(now.getFullYear());
    setMonth(now.getMonth());
    setAnchor(todayStr);
  };
  const prevPeriod = () => {
    if (view === "month") prevMonth();
    else if (view === "week") setAnchor((a) => addDays(a, -7));
    else setAnchor((a) => addDays(a, -1));
  };
  const nextPeriod = () => {
    if (view === "month") nextMonth();
    else if (view === "week") setAnchor((a) => addDays(a, 7));
    else setAnchor((a) => addDays(a, 1));
  };
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();
  const weekStartIso = getWeekStart(anchor);
  const weekDates = Array.from(
    { length: 7 },
    (_, i) => addDays(weekStartIso, i)
  );
  const dayIso = anchor;
  function getEventsForMonthDay(day) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  }
  function getTimedEventsForDateHour(dateStr, hour) {
    return events.filter((e) => {
      if (e.date !== dateStr) return false;
      const t = e.time ?? e.startTime;
      if (!t) return false;
      const h = Number.parseInt(t.split(":")[0], 10);
      return h === hour;
    });
  }
  function getAllDayEventsForDate(dateStr) {
    return events.filter((e) => e.date === dateStr && !e.time && !e.startTime);
  }
  const openCreateForm = (dateStr, time) => {
    if (!canEdit) return;
    setForm({
      open: true,
      mode: "create",
      ...EMPTY_FORM,
      date: dateStr ?? todayStr,
      time: time ?? ""
    });
  };
  const openEditForm = (event) => {
    if (!canEdit) return;
    setForm({
      open: true,
      mode: "edit",
      eventId: event.id,
      title: event.title,
      date: event.date,
      time: event.time ?? event.startTime ?? "",
      endTime: event.endTime ?? "",
      endDate: event.endDate ?? "",
      description: event.description ?? "",
      reminder: event.reminder ?? "none",
      color: event.color,
      recurring: event.recurring ?? "none",
      editScope: "this",
      confirmDelete: false
    });
  };
  const closeForm = () => setForm((prev) => ({ ...prev, open: false, confirmDelete: false }));
  const saveEvent = async () => {
    if (!form.title.trim() || !form.date) return;
    if (form.mode === "create") {
      const baseEvent = {
        id: `ev-${Date.now()}`,
        projectId: activeProjectId ?? "",
        title: form.title.trim(),
        date: form.date,
        startTime: form.time || "",
        time: form.time || void 0,
        endTime: form.endTime || void 0,
        endDate: form.endDate || void 0,
        description: form.description || void 0,
        reminder: form.reminder !== "none" ? form.reminder : void 0,
        color: form.color,
        recurring: form.recurring !== "none" ? form.recurring : "none",
        allDay: false
      };
      if (form.recurring !== "none") {
        const groupId = `rg-${Date.now()}`;
        const occurrences = generateRecurringOccurrences(
          baseEvent,
          form.recurring,
          groupId,
          form.endDate || void 0
        );
        setEvents((prev) => [...prev, ...occurrences]);
        try {
          await Promise.all(
            occurrences.map(
              (ev) => actor == null ? void 0 : actor.createCalendarEvent(toBackendEvent(ev))
            )
          );
        } catch (err) {
          toast.error(toastMessage(err, "create recurring events"));
        }
      } else {
        setEvents((prev) => [...prev, baseEvent]);
        try {
          await (actor == null ? void 0 : actor.createCalendarEvent(toBackendEvent(baseEvent)));
        } catch (err) {
          toast.error(toastMessage(err, "create event"));
        }
      }
    } else {
      const targetEvent = events.find((e) => e.id === form.eventId);
      const groupId = targetEvent == null ? void 0 : targetEvent.recurringGroupId;
      const updatedEvents = form.editScope === "future" && groupId ? events.map((e) => {
        if (e.recurringGroupId === groupId && e.date >= ((targetEvent == null ? void 0 : targetEvent.date) ?? "")) {
          return {
            ...e,
            title: form.title.trim(),
            time: form.time || void 0,
            startTime: form.time || "",
            endTime: form.endTime || void 0,
            description: form.description || void 0,
            reminder: form.reminder !== "none" ? form.reminder : void 0,
            color: form.color
          };
        }
        return e;
      }) : events.map(
        (e) => e.id === form.eventId ? {
          ...e,
          title: form.title.trim(),
          date: form.date,
          time: form.time || void 0,
          startTime: form.time || "",
          endTime: form.endTime || void 0,
          description: form.description || void 0,
          reminder: form.reminder !== "none" ? form.reminder : void 0,
          color: form.color
        } : e
      );
      setEvents(updatedEvents);
      try {
        const toUpdate = updatedEvents.filter(
          (e) => form.editScope === "future" && groupId ? e.recurringGroupId === groupId && e.date >= ((targetEvent == null ? void 0 : targetEvent.date) ?? "") : e.id === form.eventId
        );
        await Promise.all(
          toUpdate.map((ev) => actor == null ? void 0 : actor.updateCalendarEvent(toBackendEvent(ev)))
        );
      } catch (err) {
        toast.error(toastMessage(err, "update event"));
      }
    }
    closeForm();
  };
  const deleteEvent = async () => {
    if (!form.eventId) return;
    const targetEvent = events.find((e) => e.id === form.eventId);
    const groupId = targetEvent == null ? void 0 : targetEvent.recurringGroupId;
    const refDate = (targetEvent == null ? void 0 : targetEvent.date) ?? "";
    const newEvents = form.editScope === "future" && groupId ? events.filter(
      (e) => !(e.recurringGroupId === groupId && e.date >= refDate)
    ) : events.filter((e) => e.id !== form.eventId);
    setEvents(newEvents);
    try {
      const toDelete = events.filter(
        (e) => form.editScope === "future" && groupId ? e.recurringGroupId === groupId && e.date >= refDate : e.id === form.eventId
      );
      await Promise.all(
        toDelete.map((ev) => actor == null ? void 0 : actor.deleteCalendarEvent(ev.id))
      );
    } catch (err) {
      toast.error(toastMessage(err, "delete event"));
    }
    closeForm();
  };
  const editingEvent = form.mode === "edit" && form.eventId ? events.find((e) => e.id === form.eventId) : null;
  const isRecurringEdit = !!(editingEvent == null ? void 0 : editingEvent.recurringGroupId);
  const rawCells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];
  while (rawCells.length % 7 !== 0) rawCells.push(null);
  const cells = rawCells.map((day, i) => ({
    key: day !== null ? `${year}-${month}-${day}` : `empty-${month}-${i}`,
    day
  }));
  function periodLabel() {
    if (view === "month") return `${MONTHS[month]} ${year}`;
    if (view === "week") {
      const wEnd = addDays(weekStartIso, 6);
      const s = isoToDate(weekStartIso);
      const e = isoToDate(wEnd);
      if (s.getMonth() === e.getMonth())
        return `${MONTHS[s.getMonth()]} ${s.getDate()}–${e.getDate()}, ${s.getFullYear()}`;
      return `${MONTHS[s.getMonth()]} ${s.getDate()} – ${MONTHS[e.getMonth()]} ${e.getDate()}, ${s.getFullYear()}`;
    }
    const d = isoToDate(dayIso);
    return `${DAY_FULL[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 md:px-6 py-2 border-b border-border flex-shrink-0 overflow-hidden", children: !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ViewToggle, { view, onChange: setView }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: goToday,
          className: "h-8 px-3 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-muted transition-colors duration-150 min-h-[44px] sm:min-h-0",
          "data-ocid": "calendar.today.button",
          children: "Today"
        }
      ),
      canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => openCreateForm(),
          className: "h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 transition-colors duration-150 hover:bg-primary/90 min-h-[44px] sm:min-h-0",
          "data-ocid": "calendar.new.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "New Event" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "New" })
          ]
        }
      )
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 overflow-y-auto overflow-x-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 md:px-6 py-4 md:py-6", children: [
        !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}),
        view === "month" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GridNavHeader,
            {
              label: `${MONTHS[month]} ${year}`,
              onPrev: prevMonth,
              onNext: nextMonth,
              prevOcid: "calendar.prev.button",
              nextOcid: "calendar.next.button",
              prevLabel: "Previous month",
              nextLabel: "Next month"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 border-b border-border", children: DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide",
              children: d
            },
            d
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-7 gap-px bg-border",
              "aria-label": `${MONTHS[month]} ${year} calendar grid`,
              children: cells.map(({ key, day }) => {
                const dayEvents = day ? getEventsForMonthDay(day) : [];
                const isToday = isCurrentMonth && day === now.getDate();
                const dateStr = day !== null ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : null;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "aria-label": day && dateStr ? `${MONTHS[month]} ${day}, ${year}${dayEvents.length > 0 ? `, ${dayEvents.length} event${dayEvents.length !== 1 ? "s" : ""}` : ""}` : void 0,
                    tabIndex: day ? 0 : -1,
                    onKeyDown: (e) => {
                      var _a, _b, _c, _d, _e, _f, _g, _h;
                      if (!day || !dateStr) return;
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (canEdit) openCreateForm(dateStr);
                      } else if (e.key === "ArrowRight") {
                        e.preventDefault();
                        const cells2 = Array.from(
                          ((_a = e.currentTarget.parentElement) == null ? void 0 : _a.querySelectorAll(
                            "[tabindex='0']"
                          )) ?? []
                        );
                        const idx = cells2.indexOf(
                          e.currentTarget
                        );
                        (_b = cells2[idx + 1]) == null ? void 0 : _b.focus();
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        const cells2 = Array.from(
                          ((_c = e.currentTarget.parentElement) == null ? void 0 : _c.querySelectorAll(
                            "[tabindex='0']"
                          )) ?? []
                        );
                        const idx = cells2.indexOf(
                          e.currentTarget
                        );
                        (_d = cells2[idx - 1]) == null ? void 0 : _d.focus();
                      } else if (e.key === "ArrowDown") {
                        e.preventDefault();
                        const cells2 = Array.from(
                          ((_e = e.currentTarget.parentElement) == null ? void 0 : _e.querySelectorAll(
                            "[tabindex='0']"
                          )) ?? []
                        );
                        const idx = cells2.indexOf(
                          e.currentTarget
                        );
                        (_f = cells2[idx + 7]) == null ? void 0 : _f.focus();
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        const cells2 = Array.from(
                          ((_g = e.currentTarget.parentElement) == null ? void 0 : _g.querySelectorAll(
                            "[tabindex='0']"
                          )) ?? []
                        );
                        const idx = cells2.indexOf(
                          e.currentTarget
                        );
                        (_h = cells2[idx - 7]) == null ? void 0 : _h.focus();
                      }
                    },
                    className: cn(
                      "bg-background p-1 md:p-2 min-h-[60px] md:min-h-[80px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                      isToday && "bg-primary/5"
                    ),
                    children: day && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                        isToday ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium",
                            "aria-current": "date",
                            children: day
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground px-0.5", children: day }),
                        canEdit && dateStr && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: (e) => {
                              e.stopPropagation();
                              openCreateForm(dateStr);
                            },
                            className: "w-5 h-5 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-muted focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                            "aria-label": `Add event on ${MONTHS[month]} ${day}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Plus,
                              {
                                size: 10,
                                className: "text-muted-foreground"
                              }
                            )
                          }
                        )
                      ] }),
                      dayEvents.slice(0, 3).map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        EventChip,
                        {
                          ev,
                          onClick: () => openEditForm(ev),
                          ocid: `calendar.event.item.${i + 1}`
                        },
                        ev.id
                      )),
                      dayEvents.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
                        "+",
                        dayEvents.length - 3,
                        " more"
                      ] })
                    ] })
                  },
                  key
                );
              })
            }
          )
        ] }),
        view === "week" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GridNavHeader,
            {
              label: periodLabel(),
              onPrev: prevPeriod,
              onNext: nextPeriod,
              prevOcid: "calendar.prev.button",
              nextOcid: "calendar.next.button",
              prevLabel: "Previous week",
              nextLabel: "Next week"
            }
          ),
          isMobile ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: weekDates.map((iso) => {
            const d = isoToDate(iso);
            const isToday = iso === todayStr;
            const dayEvents = events.filter((e) => e.date === iso);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "inline-flex items-center justify-center w-7 h-7 rounded-full text-[13px] font-semibold flex-shrink-0",
                      isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                    ),
                    children: d.getDate()
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide", children: DAYS[d.getDay()] }),
                canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => openCreateForm(iso),
                    className: "ml-auto w-7 h-7 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors duration-150 min-h-[44px] min-w-[44px]",
                    "aria-label": `Add event on ${DAYS[d.getDay()]}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 })
                  }
                )
              ] }),
              dayEvents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/50 pl-9", children: "No events" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 pl-9", children: dayEvents.map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => openEditForm(ev),
                  className: "w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg text-white text-xs font-medium min-h-[44px] hover:opacity-90 transition-opacity duration-150",
                  style: { background: ev.color },
                  "data-ocid": `calendar.event.item.${i + 1}`,
                  children: [
                    ev.reminder && ev.reminder !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px]", children: "🔔" }),
                    (ev.time ?? ev.startTime) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80 text-[11px] flex-shrink-0", children: formatTime12(
                      ev.time ?? ev.startTime ?? ""
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: ev.title }),
                    ev.recurringGroupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70 ml-auto flex-shrink-0", children: "↻" })
                  ]
                },
                ev.id
              )) })
            ] }, iso);
          }) }) : (
            /* Desktop week view — grid layout */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid border-b border-border",
                  style: {
                    gridTemplateColumns: "56px repeat(7, minmax(80px, 1fr))"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-r border-border" }),
                    weekDates.map((iso) => {
                      const d = isoToDate(iso);
                      const isToday = iso === todayStr;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "text-center py-2.5 border-r border-border last:border-r-0",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wide", children: DAYS[d.getDay()] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: cn(
                                  "inline-flex items-center justify-center w-7 h-7 rounded-full text-[14px] font-semibold mt-0.5",
                                  isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                                ),
                                children: d.getDate()
                              }
                            )
                          ]
                        },
                        iso
                      );
                    })
                  ]
                }
              ),
              weekDates.some(
                (iso) => getAllDayEventsForDate(iso).length > 0
              ) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid border-b border-border",
                  style: {
                    gridTemplateColumns: "56px repeat(7, minmax(80px, 1fr))"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end pr-2 text-[9px] text-muted-foreground font-semibold uppercase border-r border-border py-1", children: "All day" }),
                    weekDates.map((iso) => {
                      const allDay = getAllDayEventsForDate(iso);
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "border-r border-border last:border-r-0 min-h-[28px] p-1 space-y-0.5",
                          children: allDay.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => openEditForm(ev),
                              className: "w-full text-left text-[10px] px-1.5 py-0.5 rounded text-white font-medium truncate hover:opacity-90 transition-opacity duration-150",
                              style: { background: ev.color },
                              children: ev.title
                            },
                            ev.id
                          ))
                        },
                        iso
                      );
                    })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "overflow-y-auto",
                  style: { maxHeight: "600px" },
                  children: HOURS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "grid border-b border-border",
                      style: {
                        gridTemplateColumns: "56px repeat(7, minmax(80px, 1fr))",
                        minHeight: "52px"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-end pr-2 pt-1 text-[10px] text-muted-foreground border-r border-border flex-shrink-0", children: formatHour(h) }),
                        weekDates.map((iso) => {
                          const hourEvents = getTimedEventsForDateHour(
                            iso,
                            h
                          );
                          const isToday = iso === todayStr;
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              onClick: () => {
                                if (canEdit)
                                  openCreateForm(
                                    iso,
                                    `${String(h).padStart(2, "0")}:00`
                                  );
                              },
                              onKeyUp: (e) => {
                                if (canEdit && (e.key === "Enter" || e.key === " "))
                                  openCreateForm(
                                    iso,
                                    `${String(h).padStart(2, "0")}:00`
                                  );
                              },
                              className: cn(
                                "border-r border-border last:border-r-0 p-1 text-left min-h-[52px] transition-colors duration-150",
                                canEdit && "cursor-pointer hover:bg-primary/5",
                                isToday && "bg-primary/[0.03]"
                              ),
                              "data-ocid": "calendar.week.canvas_target",
                              children: hourEvents.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "button",
                                {
                                  type: "button",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    openEditForm(ev);
                                  },
                                  className: "w-full text-left text-[10px] px-1.5 py-1 rounded text-white font-medium mb-0.5 hover:opacity-90 transition-opacity duration-150 truncate block",
                                  style: { background: ev.color },
                                  "data-ocid": "calendar.event.item.1",
                                  children: [
                                    ev.reminder && ev.reminder !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-0.5", children: "🔔" }),
                                    formatTime12(
                                      ev.time ?? ev.startTime ?? ""
                                    ),
                                    ev.endTime ? `–${formatTime12(ev.endTime)}` : "",
                                    " ",
                                    ev.title,
                                    ev.recurringGroupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70 ml-0.5", children: "↻" })
                                  ]
                                },
                                ev.id
                              ))
                            },
                            iso
                          );
                        })
                      ]
                    },
                    h
                  ))
                }
              )
            ] })
          )
        ] }),
        view === "day" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GridNavHeader,
            {
              label: periodLabel(),
              onPrev: prevPeriod,
              onNext: nextPeriod,
              prevOcid: "calendar.prev.button",
              nextOcid: "calendar.next.button",
              prevLabel: "Previous day",
              nextLabel: "Next day"
            }
          ),
          getAllDayEventsForDate(dayIso).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-4 py-2 flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-semibold uppercase mr-1 self-center", children: "All day" }),
            getAllDayEventsForDate(dayIso).map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => openEditForm(ev),
                className: "text-[11px] px-2 py-0.5 rounded text-white font-medium hover:opacity-90 transition-opacity duration-150 min-h-[36px]",
                style: { background: ev.color },
                children: ev.title
              },
              ev.id
            ))
          ] }),
          isMobile ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 space-y-2", children: events.filter((e) => e.date === dayIso).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground", children: "No events today" }),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openCreateForm(dayIso),
                className: "mt-3 flex items-center gap-1.5 mx-auto text-[12px] font-medium text-primary hover:text-primary/80 transition-colors duration-150 min-h-[44px] px-3",
                "data-ocid": "calendar.day.add_event.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                  "Add Event"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            events.filter((e) => e.date === dayIso).sort(
              (a, b) => (a.time ?? a.startTime ?? "").localeCompare(
                b.time ?? b.startTime ?? ""
              )
            ).map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openEditForm(ev),
                className: "w-full text-left flex items-center gap-3 px-3 py-3 rounded-lg text-white text-[13px] font-medium min-h-[52px] hover:opacity-90 transition-opacity duration-150",
                style: { background: ev.color },
                "data-ocid": `calendar.event.item.${i + 1}`,
                children: [
                  ev.reminder && ev.reminder !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🔔" }),
                  (ev.time ?? ev.startTime) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80 text-[12px] flex-shrink-0", children: [
                    formatTime12(
                      ev.time ?? ev.startTime ?? ""
                    ),
                    ev.endTime ? `–${formatTime12(ev.endTime)}` : ""
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: ev.title }),
                  ev.recurringGroupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70 ml-auto flex-shrink-0", children: "↻" })
                ]
              },
              ev.id
            )),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openCreateForm(dayIso),
                className: "w-full flex items-center gap-2 px-3 py-3 rounded-lg border-2 border-dashed border-border text-muted-foreground text-[12px] hover:border-primary/40 hover:text-primary transition-colors duration-150 min-h-[44px]",
                "data-ocid": "calendar.day.add_more.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                  "Add another event"
                ]
              }
            )
          ] }) }) : (
            /* Desktop day view — hour grid */
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "overflow-y-auto",
                style: { maxHeight: "600px" },
                children: HOURS.map((h) => {
                  const hourEvents = getTimedEventsForDateHour(dayIso, h);
                  const isToday = dayIso === todayStr;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-stretch border-b border-border",
                      style: { minHeight: "60px" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 shrink-0 text-xs text-muted-foreground py-2 pr-2 text-right border-r border-border", children: formatHour(h) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            onClick: () => {
                              if (canEdit)
                                openCreateForm(
                                  dayIso,
                                  `${String(h).padStart(2, "0")}:00`
                                );
                            },
                            onKeyUp: (e) => {
                              if (canEdit && (e.key === "Enter" || e.key === " "))
                                openCreateForm(
                                  dayIso,
                                  `${String(h).padStart(2, "0")}:00`
                                );
                            },
                            className: cn(
                              "flex-1 p-2 text-left transition-colors duration-150",
                              canEdit && "cursor-pointer hover:bg-primary/5",
                              isToday && "bg-primary/[0.03]"
                            ),
                            "data-ocid": "calendar.day.canvas_target",
                            children: hourEvents.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  openEditForm(ev);
                                },
                                className: "flex items-center gap-2 px-3 py-2 rounded-lg text-white text-xs font-medium mb-1 w-full text-left hover:opacity-90 transition-opacity duration-150 max-w-md",
                                style: { background: ev.color },
                                "data-ocid": "calendar.event.item.1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80", children: formatTime12(
                                    ev.time ?? ev.startTime ?? ""
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ev.title }),
                                  ev.recurringGroupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70 ml-1", children: "↻" })
                                ]
                              },
                              ev.id
                            ))
                          }
                        )
                      ]
                    },
                    h
                  );
                })
              }
            )
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: isMobile ? "absolute inset-x-0 bottom-0 z-20 rounded-t-2xl overflow-hidden" : "flex-shrink-0 border-l border-border flex flex-col bg-card",
          style: {
            width: isMobile ? "100%" : "300px",
            maxHeight: isMobile ? "90vh" : void 0,
            opacity: form.open && canEdit ? 1 : 0,
            pointerEvents: form.open && canEdit ? "auto" : "none",
            visibility: form.open && canEdit ? "visible" : "hidden",
            transition: "opacity 0.18s ease",
            background: "var(--card)",
            display: "flex",
            flexDirection: "column"
          },
          "data-ocid": "calendar.event.panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground", children: form.mode === "create" ? "New Event" : "Edit Event" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: closeForm,
                  className: "w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-colors duration-150 text-muted-foreground",
                  "data-ocid": "calendar.event.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-3.5", children: [
              isRecurringEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-3 rounded-lg border border-border bg-muted/40 space-y-2",
                  "data-ocid": "calendar.recur.panel",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide block", children: "Edit recurring event" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["this", "future"].map((scope) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setForm((prev) => ({ ...prev, editScope: scope })),
                        className: cn(
                          "flex-1 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150",
                          form.editScope === scope ? "bg-foreground text-background border-foreground" : "text-muted-foreground border-border hover:bg-muted"
                        ),
                        "data-ocid": `calendar.recur.${scope}.toggle`,
                        children: scope === "this" ? "This event" : "All future"
                      },
                      scope
                    )) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-title",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Title"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "event-title",
                    value: form.title,
                    onChange: (e) => setForm((prev) => ({ ...prev, title: e.target.value })),
                    onKeyDown: (e) => e.key === "Enter" && saveEvent(),
                    placeholder: "Event title",
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150 placeholder:text-muted-foreground",
                    "data-ocid": "calendar.event.title.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-date",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Date"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "event-date",
                    type: "date",
                    value: form.date,
                    onChange: (e) => setForm((prev) => ({ ...prev, date: e.target.value })),
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150",
                    "data-ocid": "calendar.event.date.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-time",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Start Time (optional)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "event-time",
                    type: "time",
                    value: form.time,
                    onChange: (e) => setForm((prev) => ({ ...prev, time: e.target.value })),
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150",
                    "data-ocid": "calendar.event.time.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-end-time",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "End Time (optional)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "event-end-time",
                    type: "time",
                    value: form.endTime,
                    onChange: (e) => setForm((prev) => ({ ...prev, endTime: e.target.value })),
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150",
                    "data-ocid": "calendar.event.end_time.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-desc",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Description (optional)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "event-desc",
                    value: form.description,
                    onChange: (e) => setForm((prev) => ({
                      ...prev,
                      description: e.target.value
                    })),
                    rows: 2,
                    placeholder: "Add event notes...",
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150 resize-none placeholder:text-muted-foreground",
                    "data-ocid": "calendar.event.description.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-reminder",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Reminder"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "event-reminder",
                    value: form.reminder,
                    onChange: (e) => setForm((prev) => ({
                      ...prev,
                      reminder: e.target.value
                    })),
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary cursor-pointer transition-colors duration-150",
                    "data-ocid": "calendar.event.reminder.select",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "none", children: "No reminder" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "15min", children: "15 minutes before" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "1hour", children: "1 hour before" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "1day", children: "1 day before" })
                    ]
                  }
                )
              ] }),
              form.mode === "create" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "event-recur",
                    className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                    children: "Repeat"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "event-recur",
                    value: form.recurring,
                    onChange: (e) => setForm((prev) => ({
                      ...prev,
                      recurring: e.target.value
                    })),
                    className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary cursor-pointer transition-colors duration-150",
                    "data-ocid": "calendar.event.recur.select",
                    children: RECUR_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                  }
                ),
                form.recurring !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Creates up to 12 occurrences starting from the selected date." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "event-end-date",
                        className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block",
                        children: "Ends on (optional)"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "event-end-date",
                        type: "date",
                        value: form.endDate,
                        onChange: (e) => setForm((prev) => ({
                          ...prev,
                          endDate: e.target.value
                        })),
                        className: "w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150",
                        "data-ocid": "calendar.event.end_date.input"
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block", children: "Color" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: EVENT_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setForm((prev) => ({ ...prev, color: c })),
                    className: "w-7 h-7 rounded-full hover:opacity-80 transition-opacity duration-150",
                    style: {
                      background: c,
                      outline: form.color === c ? `2px solid ${c}` : "none",
                      outlineOffset: "2px"
                    },
                    "aria-label": `Select color ${c}`,
                    "data-ocid": "calendar.event.color.button"
                  },
                  c
                )) })
              ] }),
              form.mode === "edit" && form.confirmDelete && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-3 rounded-lg border border-destructive/30 bg-destructive/5 space-y-2.5",
                  style: { transition: "opacity 0.15s ease" },
                  "data-ocid": "calendar.event.delete_confirm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-foreground font-medium", children: isRecurringEdit && form.editScope === "future" ? "Delete all future occurrences?" : "Delete this event?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: deleteEvent,
                          className: "flex-1 py-1.5 text-xs font-medium text-white bg-destructive rounded-md hover:opacity-90 transition-opacity duration-150",
                          "data-ocid": "calendar.event.delete_confirm_button",
                          children: "Delete"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setForm((prev) => ({ ...prev, confirmDelete: false })),
                          className: "flex-1 py-1.5 text-xs font-medium text-muted-foreground border border-border rounded-md hover:bg-muted transition-colors duration-150",
                          "data-ocid": "calendar.event.delete_cancel_button",
                          children: "Cancel"
                        }
                      )
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-4 border-t border-border flex-shrink-0", children: [
              form.mode === "edit" && !form.confirmDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setForm((prev) => ({ ...prev, confirmDelete: true })),
                  className: "flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-3 py-2 rounded-lg transition-colors duration-150 mr-auto",
                  "data-ocid": "calendar.event.delete_button",
                  children: isRecurringEdit && form.editScope === "future" ? "Delete all future" : "Delete"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: closeForm,
                  className: "flex-1 py-2 text-xs font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted transition-colors duration-150",
                  "data-ocid": "calendar.event.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: saveEvent,
                  disabled: !form.title.trim() || !form.date,
                  className: "flex-1 py-2 text-xs font-medium bg-primary text-primary-foreground rounded-lg transition-colors duration-150 hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed",
                  "data-ocid": "calendar.event.save_button",
                  children: form.mode === "create" ? "Create" : "Save"
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] });
}
const CalendarPage_default = reactExports.memo(CalendarPage);
export {
  CalendarPage_default as default,
  formatTime12,
  todayIso
};
