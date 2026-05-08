import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { memo, useEffect, useState } from "react";
import type { CalendarEvent as BackendCalendarEvent } from "../backend.d";

import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useEffectiveRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import { EVENT_COLORS } from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";

// ─── Constants ───────────────────────────────────────────────────────────────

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
  "December",
];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const HOURS = Array.from({ length: 16 }, (_, i) => i + 7);
const RECUR_OPTIONS = [
  { value: "none", label: "None" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
] as const;

type RecurType = "none" | "daily" | "weekly" | "monthly";
type CalView = "month" | "week" | "day";

type CalEvent = {
  id: string;
  projectId: string;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  endDate?: string;
  description?: string;
  color: string;
  recurring: string;
  reminder?: "none" | "15min" | "1hour" | "1day";
  allDay: boolean;
  time?: string;
  recurringGroupId?: string;
};

const INITIAL_EVENTS: CalEvent[] = [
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
    time: "10:00",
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
    time: "09:00",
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
    time: "14:00",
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
    time: "11:00",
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
    time: "15:00",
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
    recurringGroupId: "rg-standup",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function isoToDate(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

function dateToIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(iso: string, n: number): string {
  const d = isoToDate(iso);
  d.setDate(d.getDate() + n);
  return dateToIso(d);
}

function addMonths(iso: string, n: number): string {
  const d = isoToDate(iso);
  d.setMonth(d.getMonth() + n);
  return dateToIso(d);
}

function getWeekStart(iso: string): string {
  const d = isoToDate(iso);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  return dateToIso(d);
}

function formatHour(h: number): string {
  if (h === 12) return "12 PM";
  if (h > 12) return `${h - 12} PM`;
  return `${h} AM`;
}

/** Format "14:00" → "2:00 PM" */
export function formatTime12(time: string): string {
  if (!time) return "";
  const parts = time.split(":");
  const h = Number.parseInt(parts[0], 10);
  const m = parts[1] ?? "00";
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${m} ${suffix}`;
}

function generateRecurringOccurrences(
  base: CalEvent,
  recurType: RecurType,
  groupId: string,
  endDate?: string,
): CalEvent[] {
  const occurrences: CalEvent[] = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    let date = base.date;
    if (recurType === "daily") date = addDays(base.date, i);
    else if (recurType === "weekly") date = addDays(base.date, i * 7);
    else if (recurType === "monthly") date = addMonths(base.date, i);
    // Stop at endDate if specified
    if (endDate && date > endDate) break;
    occurrences.push({
      ...base,
      id: i === 0 ? base.id : `${base.id}-r${i}`,
      date,
      recurring: recurType,
      recurringGroupId: groupId,
      endDate,
    });
  }
  return occurrences;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function CalendarSkeleton() {
  return (
    <div className="px-6 py-6">
      <div className="grid grid-cols-7 gap-1 mb-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="h-6 flex items-center justify-center">
            <div className="h-3 w-6 rounded bg-muted animate-pulse" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 35 }, (_, i) => `cell-${i}`).map((key, i) => (
          <div
            key={key}
            className="h-20 rounded-lg border border-border bg-card p-1"
          >
            <div className="h-3 w-5 rounded bg-muted animate-pulse mb-1" />
            {i % 5 === 0 && (
              <div className="h-3 rounded bg-muted animate-pulse opacity-60" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Form State ───────────────────────────────────────────────────────────────

type EditScope = "this" | "future";

type FormState = {
  open: boolean;
  mode: "create" | "edit";
  eventId?: string;
  title: string;
  date: string;
  time: string;
  endTime: string;
  endDate: string;
  description: string;
  reminder: "none" | "15min" | "1hour" | "1day";
  color: string;
  recurring: RecurType;
  editScope: EditScope;
  confirmDelete: boolean;
};

const EMPTY_FORM: Omit<FormState, "open" | "mode"> = {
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
  confirmDelete: false,
};

function toBackendEvent(e: CalEvent, creatorUserId = ""): BackendCalendarEvent {
  return {
    id: e.id,
    projectId: e.projectId,
    title: e.title,
    date: e.date,
    startTime: e.time ?? e.startTime ?? "",
    endTime: e.endTime ?? "",
    endDate: e.endDate ?? undefined,
    description: e.description ?? "",
    color: e.color,
    recurring: e.recurring ?? "none",
    reminder: e.reminder ?? "none",
    allDay: e.allDay ?? false,
    creatorUserId,
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ViewToggle({
  view,
  onChange,
}: { view: CalView; onChange: (v: CalView) => void }) {
  return (
    <div
      className="flex gap-1 bg-muted p-0.5 rounded-lg"
      data-ocid="calendar.view.toggle"
    >
      {(["month", "week", "day"] as CalView[]).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={cn(
            "px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 capitalize",
            view === v
              ? "bg-background shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
          data-ocid={`calendar.${v}.tab`}
        >
          {v.charAt(0).toUpperCase() + v.slice(1)}
        </button>
      ))}
    </div>
  );
}

function GridNavHeader({
  label,
  onPrev,
  onNext,
  prevOcid,
  nextOcid,
  prevLabel,
  nextLabel,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  prevOcid: string;
  nextOcid: string;
  prevLabel?: string;
  nextLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
      <button
        type="button"
        onClick={onPrev}
        className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
        data-ocid={prevOcid}
        aria-label={prevLabel ?? "Previous"}
      >
        <ChevronLeft size={14} />
      </button>
      <span
        className="font-semibold text-[14px] text-foreground"
        aria-live="polite"
        aria-atomic="true"
      >
        {label}
      </span>
      <button
        type="button"
        onClick={onNext}
        className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
        data-ocid={nextOcid}
        aria-label={nextLabel ?? "Next"}
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

function EventChip({
  ev,
  onClick,
  ocid,
}: { ev: CalEvent; onClick: () => void; ocid?: string }) {
  const timeStr = ev.time ?? ev.startTime;
  return (
    <button
      type="button"
      className="w-full text-left text-xs px-1.5 py-0.5 rounded text-white font-medium truncate cursor-pointer hover:opacity-90 transition-opacity duration-150 mb-0.5"
      style={{ background: ev.color }}
      onClick={onClick}
      data-ocid={ocid}
    >
      {ev.reminder && ev.reminder !== "none" && (
        <span className="mr-0.5 text-[10px]">🔔</span>
      )}
      {timeStr && (
        <span className="opacity-80 mr-1 text-[10px]">
          {formatTime12(timeStr)}
        </span>
      )}
      {ev.title}
      {ev.recurringGroupId && <span className="opacity-70 ml-1">↻</span>}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function CalendarPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const isMobile = useIsMobile();
  const now = new Date();
  const todayStr = todayIso();

  const [view, setView] = useState<CalView>("month");
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [anchor, setAnchor] = useState<string>(todayStr);
  const [events, setEvents] = useState<CalEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [form, setForm] = useState<FormState>({
    open: false,
    mode: "create",
    ...EMPTY_FORM,
  });

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor!.getCalendarEvents();
        if (!cancelled) {
          const enriched: CalEvent[] = result.map((e) => ({
            id: e.id,
            projectId: e.projectId,
            title: e.title,
            date: e.date,
            startTime: e.startTime,
            endTime: e.endTime || undefined,
            endDate: e.endDate || undefined,
            description: e.description || undefined,
            color: e.color,
            recurring: e.recurring,
            reminder: (e.reminder as CalEvent["reminder"]) || undefined,
            allDay: e.allDay,
            time: e.startTime || undefined,
          }));
          setEvents(enriched.length > 0 ? enriched : INITIAL_EVENTS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load calendar events"), {
          category: "polling-calendar",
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

  // ── Navigation ────────────────────────────────────────────────────────────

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
  const weekDates = Array.from({ length: 7 }, (_, i) =>
    addDays(weekStartIso, i),
  );
  const dayIso = anchor;

  function getEventsForMonthDay(day: number): CalEvent[] {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  }

  function getTimedEventsForDateHour(
    dateStr: string,
    hour: number,
  ): CalEvent[] {
    return events.filter((e) => {
      if (e.date !== dateStr) return false;
      const t = e.time ?? e.startTime;
      if (!t) return false;
      const h = Number.parseInt(t.split(":")[0], 10);
      return h === hour;
    });
  }

  function getAllDayEventsForDate(dateStr: string): CalEvent[] {
    return events.filter((e) => e.date === dateStr && !e.time && !e.startTime);
  }

  const openCreateForm = (dateStr?: string, time?: string) => {
    if (!canEdit) return;
    setForm({
      open: true,
      mode: "create",
      ...EMPTY_FORM,
      date: dateStr ?? todayStr,
      time: time ?? "",
    });
  };

  const openEditForm = (event: CalEvent) => {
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
      reminder: (event.reminder as FormState["reminder"]) ?? "none",
      color: event.color,
      recurring: (event.recurring as RecurType) ?? "none",
      editScope: "this",
      confirmDelete: false,
    });
  };

  const closeForm = () =>
    setForm((prev) => ({ ...prev, open: false, confirmDelete: false }));

  const saveEvent = async () => {
    if (!form.title.trim() || !form.date) return;

    if (form.mode === "create") {
      const baseEvent: CalEvent = {
        id: `ev-${Date.now()}`,
        projectId: activeProjectId ?? "",
        title: form.title.trim(),
        date: form.date,
        startTime: form.time || "",
        time: form.time || undefined,
        endTime: form.endTime || undefined,
        endDate: form.endDate || undefined,
        description: form.description || undefined,
        reminder: form.reminder !== "none" ? form.reminder : undefined,
        color: form.color,
        recurring: form.recurring !== "none" ? form.recurring : "none",
        allDay: false,
      };

      if (form.recurring !== "none") {
        const groupId = `rg-${Date.now()}`;
        const occurrences = generateRecurringOccurrences(
          baseEvent,
          form.recurring,
          groupId,
          form.endDate || undefined,
        );
        setEvents((prev) => [...prev, ...occurrences]);
        try {
          await Promise.all(
            occurrences.map((ev) =>
              actor?.createCalendarEvent(toBackendEvent(ev)),
            ),
          );
        } catch (err) {
          toast.error(toastMessage(err, "create recurring events"));
        }
      } else {
        setEvents((prev) => [...prev, baseEvent]);
        try {
          await actor?.createCalendarEvent(toBackendEvent(baseEvent));
        } catch (err) {
          toast.error(toastMessage(err, "create event"));
        }
      }
    } else {
      const targetEvent = events.find((e) => e.id === form.eventId);
      const groupId = targetEvent?.recurringGroupId;

      const updatedEvents =
        form.editScope === "future" && groupId
          ? events.map((e) => {
              if (
                e.recurringGroupId === groupId &&
                e.date >= (targetEvent?.date ?? "")
              ) {
                return {
                  ...e,
                  title: form.title.trim(),
                  time: form.time || undefined,
                  startTime: form.time || "",
                  endTime: form.endTime || undefined,
                  description: form.description || undefined,
                  reminder:
                    form.reminder !== "none" ? form.reminder : undefined,
                  color: form.color,
                };
              }
              return e;
            })
          : events.map((e) =>
              e.id === form.eventId
                ? {
                    ...e,
                    title: form.title.trim(),
                    date: form.date,
                    time: form.time || undefined,
                    startTime: form.time || "",
                    endTime: form.endTime || undefined,
                    description: form.description || undefined,
                    reminder:
                      form.reminder !== "none" ? form.reminder : undefined,
                    color: form.color,
                  }
                : e,
            );
      setEvents(updatedEvents);
      try {
        const toUpdate = updatedEvents.filter((e) =>
          form.editScope === "future" && groupId
            ? e.recurringGroupId === groupId &&
              e.date >= (targetEvent?.date ?? "")
            : e.id === form.eventId,
        );
        await Promise.all(
          toUpdate.map((ev) => actor?.updateCalendarEvent(toBackendEvent(ev))),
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
    const groupId = targetEvent?.recurringGroupId;
    const refDate = targetEvent?.date ?? "";

    const newEvents =
      form.editScope === "future" && groupId
        ? events.filter(
            (e) => !(e.recurringGroupId === groupId && e.date >= refDate),
          )
        : events.filter((e) => e.id !== form.eventId);
    setEvents(newEvents);

    try {
      const toDelete = events.filter((e) =>
        form.editScope === "future" && groupId
          ? e.recurringGroupId === groupId && e.date >= refDate
          : e.id === form.eventId,
      );
      await Promise.all(
        toDelete.map((ev) => actor?.deleteCalendarEvent(ev.id)),
      );
    } catch (err) {
      toast.error(toastMessage(err, "delete event"));
    }
    closeForm();
  };

  const editingEvent =
    form.mode === "edit" && form.eventId
      ? events.find((e) => e.id === form.eventId)
      : null;
  const isRecurringEdit = !!editingEvent?.recurringGroupId;

  const rawCells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (rawCells.length % 7 !== 0) rawCells.push(null);
  const cells = rawCells.map((day, i) => ({
    key: day !== null ? `${year}-${month}-${day}` : `empty-${month}-${i}`,
    day,
  }));

  function periodLabel(): string {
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

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* ── Action bar — no page title, topbar is source of truth ─────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 md:px-6 py-2 border-b border-border flex-shrink-0 overflow-hidden">
        {!isLoading && (
          <div className="flex items-center gap-2 flex-wrap overflow-hidden">
            <ViewToggle view={view} onChange={setView} />
            <button
              type="button"
              onClick={goToday}
              className="h-8 px-3 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-muted transition-colors duration-150 min-h-[44px] sm:min-h-0"
              data-ocid="calendar.today.button"
            >
              Today
            </button>
            {canEdit && (
              <button
                type="button"
                onClick={() => openCreateForm()}
                className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 transition-colors duration-150 hover:bg-primary/90 min-h-[44px] sm:min-h-0"
                data-ocid="calendar.new.primary_button"
              >
                <Plus size={13} />
                <span className="hidden sm:inline">New Event</span>
                <span className="sm:hidden">New</span>
              </button>
            )}
          </div>
        )}
      </div>

      {isLoading ? (
        <CalendarSkeleton />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* ── Main calendar area ─────────────────────────────────────────── */}
          <div className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden">
            <div className="px-3 md:px-6 py-4 md:py-6">
              {!canEdit && <ReadOnlyBanner />}

              {/* ── MONTH VIEW ──────────────────────────────────────────────── */}
              {view === "month" && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <GridNavHeader
                    label={`${MONTHS[month]} ${year}`}
                    onPrev={prevMonth}
                    onNext={nextMonth}
                    prevOcid="calendar.prev.button"
                    nextOcid="calendar.next.button"
                    prevLabel="Previous month"
                    nextLabel="Next month"
                  />
                  {/* Day-of-week header */}
                  <div className="grid grid-cols-7 border-b border-border">
                    {DAYS.map((d) => (
                      <div
                        key={d}
                        className="text-center py-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide"
                      >
                        {d}
                      </div>
                    ))}
                  </div>
                  {/* Day cells */}
                  <div
                    className="grid grid-cols-7 gap-px bg-border"
                    aria-label={`${MONTHS[month]} ${year} calendar grid`}
                  >
                    {cells.map(({ key, day }) => {
                      const dayEvents = day ? getEventsForMonthDay(day) : [];
                      const isToday = isCurrentMonth && day === now.getDate();
                      const dateStr =
                        day !== null
                          ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                          : null;
                      return (
                        <div
                          key={key}
                          aria-label={
                            day && dateStr
                              ? `${MONTHS[month]} ${day}, ${year}${dayEvents.length > 0 ? `, ${dayEvents.length} event${dayEvents.length !== 1 ? "s" : ""}` : ""}`
                              : undefined
                          }
                          tabIndex={day ? 0 : -1}
                          onKeyDown={(e) => {
                            if (!day || !dateStr) return;
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              if (canEdit) openCreateForm(dateStr);
                            } else if (e.key === "ArrowRight") {
                              e.preventDefault();
                              const cells = Array.from(
                                e.currentTarget.parentElement?.querySelectorAll(
                                  "[tabindex='0']",
                                ) ?? [],
                              ) as HTMLElement[];
                              const idx = cells.indexOf(
                                e.currentTarget as HTMLElement,
                              );
                              cells[idx + 1]?.focus();
                            } else if (e.key === "ArrowLeft") {
                              e.preventDefault();
                              const cells = Array.from(
                                e.currentTarget.parentElement?.querySelectorAll(
                                  "[tabindex='0']",
                                ) ?? [],
                              ) as HTMLElement[];
                              const idx = cells.indexOf(
                                e.currentTarget as HTMLElement,
                              );
                              cells[idx - 1]?.focus();
                            } else if (e.key === "ArrowDown") {
                              e.preventDefault();
                              const cells = Array.from(
                                e.currentTarget.parentElement?.querySelectorAll(
                                  "[tabindex='0']",
                                ) ?? [],
                              ) as HTMLElement[];
                              const idx = cells.indexOf(
                                e.currentTarget as HTMLElement,
                              );
                              cells[idx + 7]?.focus();
                            } else if (e.key === "ArrowUp") {
                              e.preventDefault();
                              const cells = Array.from(
                                e.currentTarget.parentElement?.querySelectorAll(
                                  "[tabindex='0']",
                                ) ?? [],
                              ) as HTMLElement[];
                              const idx = cells.indexOf(
                                e.currentTarget as HTMLElement,
                              );
                              cells[idx - 7]?.focus();
                            }
                          }}
                          className={cn(
                            "bg-background p-1 md:p-2 min-h-[60px] md:min-h-[80px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                            isToday && "bg-primary/5",
                          )}
                        >
                          {day && (
                            <>
                              <div className="flex items-center justify-between mb-1">
                                {isToday ? (
                                  <span
                                    className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium"
                                    aria-current="date"
                                  >
                                    {day}
                                  </span>
                                ) : (
                                  <span className="text-xs font-medium text-foreground px-0.5">
                                    {day}
                                  </span>
                                )}
                                {canEdit && dateStr && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openCreateForm(dateStr);
                                    }}
                                    className="w-5 h-5 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-muted focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                                    aria-label={`Add event on ${MONTHS[month]} ${day}`}
                                  >
                                    <Plus
                                      size={10}
                                      className="text-muted-foreground"
                                    />
                                  </button>
                                )}
                              </div>
                              {dayEvents.slice(0, 3).map((ev, i) => (
                                <EventChip
                                  key={ev.id}
                                  ev={ev}
                                  onClick={() => openEditForm(ev)}
                                  ocid={`calendar.event.item.${i + 1}`}
                                />
                              ))}
                              {dayEvents.length > 3 && (
                                <div className="text-[10px] text-muted-foreground mt-0.5">
                                  +{dayEvents.length - 3} more
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ── WEEK VIEW ───────────────────────────────────────────────── */}
              {view === "week" && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <GridNavHeader
                    label={periodLabel()}
                    onPrev={prevPeriod}
                    onNext={nextPeriod}
                    prevOcid="calendar.prev.button"
                    nextOcid="calendar.next.button"
                    prevLabel="Previous week"
                    nextLabel="Next week"
                  />

                  {/* Mobile week view — stacked list of days with events */}
                  {isMobile ? (
                    <div className="divide-y divide-border">
                      {weekDates.map((iso) => {
                        const d = isoToDate(iso);
                        const isToday = iso === todayStr;
                        const dayEvents = events.filter((e) => e.date === iso);
                        return (
                          <div key={iso} className="p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <div
                                className={cn(
                                  "inline-flex items-center justify-center w-7 h-7 rounded-full text-[13px] font-semibold flex-shrink-0",
                                  isToday
                                    ? "bg-primary text-primary-foreground"
                                    : "text-foreground",
                                )}
                              >
                                {d.getDate()}
                              </div>
                              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
                                {DAYS[d.getDay()]}
                              </span>
                              {canEdit && (
                                <button
                                  type="button"
                                  onClick={() => openCreateForm(iso)}
                                  className="ml-auto w-7 h-7 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors duration-150 min-h-[44px] min-w-[44px]"
                                  aria-label={`Add event on ${DAYS[d.getDay()]}`}
                                >
                                  <Plus size={13} />
                                </button>
                              )}
                            </div>
                            {dayEvents.length === 0 ? (
                              <p className="text-[11px] text-muted-foreground/50 pl-9">
                                No events
                              </p>
                            ) : (
                              <div className="space-y-1 pl-9">
                                {dayEvents.map((ev, i) => (
                                  <button
                                    key={ev.id}
                                    type="button"
                                    onClick={() => openEditForm(ev)}
                                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg text-white text-xs font-medium min-h-[44px] hover:opacity-90 transition-opacity duration-150"
                                    style={{ background: ev.color }}
                                    data-ocid={`calendar.event.item.${i + 1}`}
                                  >
                                    {ev.reminder && ev.reminder !== "none" && (
                                      <span className="text-[11px]">🔔</span>
                                    )}
                                    {(ev.time ?? ev.startTime) && (
                                      <span className="opacity-80 text-[11px] flex-shrink-0">
                                        {formatTime12(
                                          ev.time ?? ev.startTime ?? "",
                                        )}
                                      </span>
                                    )}
                                    <span className="truncate">{ev.title}</span>
                                    {ev.recurringGroupId && (
                                      <span className="opacity-70 ml-auto flex-shrink-0">
                                        ↻
                                      </span>
                                    )}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* Desktop week view — grid layout */
                    <div className="overflow-x-auto">
                      {/* Day column headers */}
                      <div
                        className="grid border-b border-border"
                        style={{
                          gridTemplateColumns:
                            "56px repeat(7, minmax(80px, 1fr))",
                        }}
                      >
                        <div className="border-r border-border" />
                        {weekDates.map((iso) => {
                          const d = isoToDate(iso);
                          const isToday = iso === todayStr;
                          return (
                            <div
                              key={iso}
                              className="text-center py-2.5 border-r border-border last:border-r-0"
                            >
                              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
                                {DAYS[d.getDay()]}
                              </div>
                              <div
                                className={cn(
                                  "inline-flex items-center justify-center w-7 h-7 rounded-full text-[14px] font-semibold mt-0.5",
                                  isToday
                                    ? "bg-primary text-primary-foreground"
                                    : "text-foreground",
                                )}
                              >
                                {d.getDate()}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {/* All-day row */}
                      {weekDates.some(
                        (iso) => getAllDayEventsForDate(iso).length > 0,
                      ) && (
                        <div
                          className="grid border-b border-border"
                          style={{
                            gridTemplateColumns:
                              "56px repeat(7, minmax(80px, 1fr))",
                          }}
                        >
                          <div className="flex items-center justify-end pr-2 text-[9px] text-muted-foreground font-semibold uppercase border-r border-border py-1">
                            All day
                          </div>
                          {weekDates.map((iso) => {
                            const allDay = getAllDayEventsForDate(iso);
                            return (
                              <div
                                key={iso}
                                className="border-r border-border last:border-r-0 min-h-[28px] p-1 space-y-0.5"
                              >
                                {allDay.map((ev) => (
                                  <button
                                    key={ev.id}
                                    type="button"
                                    onClick={() => openEditForm(ev)}
                                    className="w-full text-left text-[10px] px-1.5 py-0.5 rounded text-white font-medium truncate hover:opacity-90 transition-opacity duration-150"
                                    style={{ background: ev.color }}
                                  >
                                    {ev.title}
                                  </button>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {/* Hour rows */}
                      <div
                        className="overflow-y-auto"
                        style={{ maxHeight: "600px" }}
                      >
                        {HOURS.map((h) => (
                          <div
                            key={h}
                            className="grid border-b border-border"
                            style={{
                              gridTemplateColumns:
                                "56px repeat(7, minmax(80px, 1fr))",
                              minHeight: "52px",
                            }}
                          >
                            <div className="flex items-start justify-end pr-2 pt-1 text-[10px] text-muted-foreground border-r border-border flex-shrink-0">
                              {formatHour(h)}
                            </div>
                            {weekDates.map((iso) => {
                              const hourEvents = getTimedEventsForDateHour(
                                iso,
                                h,
                              );
                              const isToday = iso === todayStr;
                              return (
                                <div
                                  key={iso}
                                  onClick={() => {
                                    if (canEdit)
                                      openCreateForm(
                                        iso,
                                        `${String(h).padStart(2, "0")}:00`,
                                      );
                                  }}
                                  onKeyUp={(e) => {
                                    if (
                                      canEdit &&
                                      (e.key === "Enter" || e.key === " ")
                                    )
                                      openCreateForm(
                                        iso,
                                        `${String(h).padStart(2, "0")}:00`,
                                      );
                                  }}
                                  className={cn(
                                    "border-r border-border last:border-r-0 p-1 text-left min-h-[52px] transition-colors duration-150",
                                    canEdit &&
                                      "cursor-pointer hover:bg-primary/5",
                                    isToday && "bg-primary/[0.03]",
                                  )}
                                  data-ocid="calendar.week.canvas_target"
                                >
                                  {hourEvents.map((ev) => (
                                    <button
                                      key={ev.id}
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        openEditForm(ev);
                                      }}
                                      className="w-full text-left text-[10px] px-1.5 py-1 rounded text-white font-medium mb-0.5 hover:opacity-90 transition-opacity duration-150 truncate block"
                                      style={{ background: ev.color }}
                                      data-ocid="calendar.event.item.1"
                                    >
                                      {ev.reminder &&
                                        ev.reminder !== "none" && (
                                          <span className="mr-0.5">🔔</span>
                                        )}
                                      {formatTime12(
                                        ev.time ?? ev.startTime ?? "",
                                      )}
                                      {ev.endTime
                                        ? `–${formatTime12(ev.endTime)}`
                                        : ""}{" "}
                                      {ev.title}
                                      {ev.recurringGroupId && (
                                        <span className="opacity-70 ml-0.5">
                                          ↻
                                        </span>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* end overflow-x-auto */}
                </div>
              )}

              {/* ── DAY VIEW ────────────────────────────────────────────────── */}
              {view === "day" && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <GridNavHeader
                    label={periodLabel()}
                    onPrev={prevPeriod}
                    onNext={nextPeriod}
                    prevOcid="calendar.prev.button"
                    nextOcid="calendar.next.button"
                    prevLabel="Previous day"
                    nextLabel="Next day"
                  />
                  {getAllDayEventsForDate(dayIso).length > 0 && (
                    <div className="border-b border-border px-4 py-2 flex flex-wrap gap-1.5">
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase mr-1 self-center">
                        All day
                      </span>
                      {getAllDayEventsForDate(dayIso).map((ev) => (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => openEditForm(ev)}
                          className="text-[11px] px-2 py-0.5 rounded text-white font-medium hover:opacity-90 transition-opacity duration-150 min-h-[36px]"
                          style={{ background: ev.color }}
                        >
                          {ev.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Mobile day view — stacked event list */}
                  {isMobile ? (
                    <div className="p-3 space-y-2">
                      {events.filter((e) => e.date === dayIso).length === 0 ? (
                        <div className="py-8 text-center">
                          <p className="text-[13px] text-muted-foreground">
                            No events today
                          </p>
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => openCreateForm(dayIso)}
                              className="mt-3 flex items-center gap-1.5 mx-auto text-[12px] font-medium text-primary hover:text-primary/80 transition-colors duration-150 min-h-[44px] px-3"
                              data-ocid="calendar.day.add_event.button"
                            >
                              <Plus size={14} />
                              Add Event
                            </button>
                          )}
                        </div>
                      ) : (
                        <>
                          {events
                            .filter((e) => e.date === dayIso)
                            .sort((a, b) =>
                              (a.time ?? a.startTime ?? "").localeCompare(
                                b.time ?? b.startTime ?? "",
                              ),
                            )
                            .map((ev, i) => (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => openEditForm(ev)}
                                className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-lg text-white text-[13px] font-medium min-h-[52px] hover:opacity-90 transition-opacity duration-150"
                                style={{ background: ev.color }}
                                data-ocid={`calendar.event.item.${i + 1}`}
                              >
                                {ev.reminder && ev.reminder !== "none" && (
                                  <span>🔔</span>
                                )}
                                {(ev.time ?? ev.startTime) && (
                                  <span className="opacity-80 text-[12px] flex-shrink-0">
                                    {formatTime12(
                                      ev.time ?? ev.startTime ?? "",
                                    )}
                                    {ev.endTime
                                      ? `–${formatTime12(ev.endTime)}`
                                      : ""}
                                  </span>
                                )}
                                <span className="truncate">{ev.title}</span>
                                {ev.recurringGroupId && (
                                  <span className="opacity-70 ml-auto flex-shrink-0">
                                    ↻
                                  </span>
                                )}
                              </button>
                            ))}
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => openCreateForm(dayIso)}
                              className="w-full flex items-center gap-2 px-3 py-3 rounded-lg border-2 border-dashed border-border text-muted-foreground text-[12px] hover:border-primary/40 hover:text-primary transition-colors duration-150 min-h-[44px]"
                              data-ocid="calendar.day.add_more.button"
                            >
                              <Plus size={13} />
                              Add another event
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  ) : (
                    /* Desktop day view — hour grid */
                    <div
                      className="overflow-y-auto"
                      style={{ maxHeight: "600px" }}
                    >
                      {HOURS.map((h) => {
                        const hourEvents = getTimedEventsForDateHour(dayIso, h);
                        const isToday = dayIso === todayStr;
                        return (
                          <div
                            key={h}
                            className="flex items-stretch border-b border-border"
                            style={{ minHeight: "60px" }}
                          >
                            <div className="w-16 shrink-0 text-xs text-muted-foreground py-2 pr-2 text-right border-r border-border">
                              {formatHour(h)}
                            </div>
                            <div
                              onClick={() => {
                                if (canEdit)
                                  openCreateForm(
                                    dayIso,
                                    `${String(h).padStart(2, "0")}:00`,
                                  );
                              }}
                              onKeyUp={(e) => {
                                if (
                                  canEdit &&
                                  (e.key === "Enter" || e.key === " ")
                                )
                                  openCreateForm(
                                    dayIso,
                                    `${String(h).padStart(2, "0")}:00`,
                                  );
                              }}
                              className={cn(
                                "flex-1 p-2 text-left transition-colors duration-150",
                                canEdit && "cursor-pointer hover:bg-primary/5",
                                isToday && "bg-primary/[0.03]",
                              )}
                              data-ocid="calendar.day.canvas_target"
                            >
                              {hourEvents.map((ev) => (
                                <button
                                  key={ev.id}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditForm(ev);
                                  }}
                                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white text-xs font-medium mb-1 w-full text-left hover:opacity-90 transition-opacity duration-150 max-w-md"
                                  style={{ background: ev.color }}
                                  data-ocid="calendar.event.item.1"
                                >
                                  <span className="opacity-80">
                                    {formatTime12(
                                      ev.time ?? ev.startTime ?? "",
                                    )}
                                  </span>
                                  <span>{ev.title}</span>
                                  {ev.recurringGroupId && (
                                    <span className="opacity-70 ml-1">↻</span>
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── Event form panel ─────────────────────────────────────────────── */}
          <div
            className={
              isMobile
                ? "absolute inset-x-0 bottom-0 z-20 rounded-t-2xl overflow-hidden"
                : "flex-shrink-0 border-l border-border flex flex-col bg-card"
            }
            style={{
              width: isMobile ? "100%" : "300px",
              maxHeight: isMobile ? "90vh" : undefined,
              opacity: form.open && canEdit ? 1 : 0,
              pointerEvents: form.open && canEdit ? "auto" : "none",
              visibility: form.open && canEdit ? "visible" : "hidden",
              transition: "opacity 0.18s ease",
              background: "var(--card)",
              display: "flex",
              flexDirection: "column",
            }}
            data-ocid="calendar.event.panel"
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0">
              <span className="font-semibold text-[13px] text-foreground">
                {form.mode === "create" ? "New Event" : "Edit Event"}
              </span>
              <button
                type="button"
                onClick={closeForm}
                className="w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-colors duration-150 text-muted-foreground"
                data-ocid="calendar.event.close_button"
              >
                <X size={13} />
              </button>
            </div>

            {/* Panel body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {/* Recurring edit scope */}
              {isRecurringEdit && (
                <div
                  className="p-3 rounded-lg border border-border bg-muted/40 space-y-2"
                  data-ocid="calendar.recur.panel"
                >
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide block">
                    Edit recurring event
                  </span>
                  <div className="flex gap-2">
                    {(["this", "future"] as EditScope[]).map((scope) => (
                      <button
                        key={scope}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, editScope: scope }))
                        }
                        className={cn(
                          "flex-1 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150",
                          form.editScope === scope
                            ? "bg-foreground text-background border-foreground"
                            : "text-muted-foreground border-border hover:bg-muted",
                        )}
                        data-ocid={`calendar.recur.${scope}.toggle`}
                      >
                        {scope === "this" ? "This event" : "All future"}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Title */}
              <div>
                <label
                  htmlFor="event-title"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  Title
                </label>
                <input
                  id="event-title"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && saveEvent()}
                  placeholder="Event title"
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150 placeholder:text-muted-foreground"
                  data-ocid="calendar.event.title.input"
                />
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="event-date"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  Date
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150"
                  data-ocid="calendar.event.date.input"
                />
              </div>

              {/* Start time */}
              <div>
                <label
                  htmlFor="event-time"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  Start Time (optional)
                </label>
                <input
                  id="event-time"
                  type="time"
                  value={form.time}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, time: e.target.value }))
                  }
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150"
                  data-ocid="calendar.event.time.input"
                />
              </div>

              {/* End time */}
              <div>
                <label
                  htmlFor="event-end-time"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  End Time (optional)
                </label>
                <input
                  id="event-end-time"
                  type="time"
                  value={form.endTime}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, endTime: e.target.value }))
                  }
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150"
                  data-ocid="calendar.event.end_time.input"
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="event-desc"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  Description (optional)
                </label>
                <textarea
                  id="event-desc"
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  rows={2}
                  placeholder="Add event notes..."
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150 resize-none placeholder:text-muted-foreground"
                  data-ocid="calendar.event.description.input"
                />
              </div>

              {/* Reminder */}
              <div>
                <label
                  htmlFor="event-reminder"
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                >
                  Reminder
                </label>
                <select
                  id="event-reminder"
                  value={form.reminder}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      reminder: e.target.value as FormState["reminder"],
                    }))
                  }
                  className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary cursor-pointer transition-colors duration-150"
                  data-ocid="calendar.event.reminder.select"
                >
                  <option value="none">No reminder</option>
                  <option value="15min">15 minutes before</option>
                  <option value="1hour">1 hour before</option>
                  <option value="1day">1 day before</option>
                </select>
              </div>

              {/* Recurrence (create only) */}
              {form.mode === "create" && (
                <div>
                  <label
                    htmlFor="event-recur"
                    className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                  >
                    Repeat
                  </label>
                  <select
                    id="event-recur"
                    value={form.recurring}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        recurring: e.target.value as RecurType,
                      }))
                    }
                    className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary cursor-pointer transition-colors duration-150"
                    data-ocid="calendar.event.recur.select"
                  >
                    {RECUR_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {form.recurring !== "none" && (
                    <div className="mt-2 space-y-2">
                      <p className="text-[11px] text-muted-foreground">
                        Creates up to 12 occurrences starting from the selected
                        date.
                      </p>
                      <div>
                        <label
                          htmlFor="event-end-date"
                          className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block"
                        >
                          Ends on (optional)
                        </label>
                        <input
                          id="event-end-date"
                          type="date"
                          value={form.endDate}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              endDate: e.target.value,
                            }))
                          }
                          className="w-full text-[13px] text-foreground bg-background border border-input rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors duration-150"
                          data-ocid="calendar.event.end_date.input"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Color picker */}
              <div>
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block">
                  Color
                </span>
                <div className="flex gap-2 flex-wrap">
                  {EVENT_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, color: c }))}
                      className="w-7 h-7 rounded-full hover:opacity-80 transition-opacity duration-150"
                      style={{
                        background: c,
                        outline: form.color === c ? `2px solid ${c}` : "none",
                        outlineOffset: "2px",
                      }}
                      aria-label={`Select color ${c}`}
                      data-ocid="calendar.event.color.button"
                    />
                  ))}
                </div>
              </div>

              {/* Inline delete confirm */}
              {form.mode === "edit" && form.confirmDelete && (
                <div
                  className="p-3 rounded-lg border border-destructive/30 bg-destructive/5 space-y-2.5"
                  style={{ transition: "opacity 0.15s ease" }}
                  data-ocid="calendar.event.delete_confirm"
                >
                  <p className="text-[12px] text-foreground font-medium">
                    {isRecurringEdit && form.editScope === "future"
                      ? "Delete all future occurrences?"
                      : "Delete this event?"}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={deleteEvent}
                      className="flex-1 py-1.5 text-xs font-medium text-white bg-destructive rounded-md hover:opacity-90 transition-opacity duration-150"
                      data-ocid="calendar.event.delete_confirm_button"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, confirmDelete: false }))
                      }
                      className="flex-1 py-1.5 text-xs font-medium text-muted-foreground border border-border rounded-md hover:bg-muted transition-colors duration-150"
                      data-ocid="calendar.event.delete_cancel_button"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Panel footer */}
            <div className="flex items-center gap-2 px-4 py-4 border-t border-border flex-shrink-0">
              {form.mode === "edit" && !form.confirmDelete && (
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, confirmDelete: true }))
                  }
                  className="flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-3 py-2 rounded-lg transition-colors duration-150 mr-auto"
                  data-ocid="calendar.event.delete_button"
                >
                  {isRecurringEdit && form.editScope === "future"
                    ? "Delete all future"
                    : "Delete"}
                </button>
              )}
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 py-2 text-xs font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted transition-colors duration-150"
                data-ocid="calendar.event.cancel_button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveEvent}
                disabled={!form.title.trim() || !form.date}
                className="flex-1 py-2 text-xs font-medium bg-primary text-primary-foreground rounded-lg transition-colors duration-150 hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
                data-ocid="calendar.event.save_button"
              >
                {form.mode === "create" ? "Create" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(CalendarPage);
