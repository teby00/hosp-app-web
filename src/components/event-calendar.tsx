"use client";

import { addDays, format, isSameMonth } from "date-fns";
import { es } from "date-fns/locale";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  AgendaDaysToShow,
  AgendaView,
  addHoursToDate,
  CalendarDndProvider,
  type CalendarEvent,
  type CalendarView,
  EventDialog,
  EventGap,
  EventHeight,
  MonthView,
  WeekCellsHeight,
} from "@/components/index";
import { cn } from "@/lib/utils";
import { Button, ListBox, Select } from "@heroui/react";
import { Cirugia } from "@/app/(dashboard)/cirugias/types";
import { useQueryStates } from "nuqs";
import { cirugiasSearchParams } from "@/app/(dashboard)/cirugias/searchParams";
import { formatInTimeZone } from "date-fns-tz";

export interface EventCalendarProps {
  events?: Cirugia[];
  onEventAdd?: (event: CalendarEvent) => void;
  onEventUpdate?: (cirugia: Cirugia) => void;
  onEventDelete?: (eventId: string) => void;
  className?: string;
  initialView?: CalendarView;
}

export function EventCalendar({
  events = [],
  onEventAdd,
  onEventUpdate,
  onEventDelete,
  className,
  initialView = "agenda",
}: EventCalendarProps) {
  const [view, setView] = useState<CalendarView>(initialView);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null,
  );

  const [isPending, startTransition] = useTransition();

  const [{ date, type }, setParams] = useQueryStates(cirugiasSearchParams, {
    shallow: false,
    history: "push",
    startTransition,
  });
  console.log(date);
  const hoy = formatInTimeZone(new Date(), "America/Havana", "yyyy-MM-dd");

  // Add keyboard shortcuts for view switching
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        isEventDialogOpen ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }
      switch (e.key.toLowerCase()) {
        case "m":
          setParams({ type: "mes" });
          break;
        case "a":
          setParams({ type: "agenda" });
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isEventDialogOpen, setParams]);

  const toDateParam = (d: Date) =>
    formatInTimeZone(d, "America/Havana", "yyyy-MM-dd");

  function addDaysToDateParam(dateStr: string, days: number): string {
    const [y, m, d] = dateStr.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function addMonthsToDateParam(dateStr: string, months: number): string {
    const [y, m, d] = dateStr.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    date.setUTCMonth(date.getUTCMonth() + months);
    return date.toISOString().slice(0, 10);
  }

  const handlePrevious = () => {
    if (type === "mes") {
      setParams({ date: addMonthsToDateParam(date, 1) });
    } else {
      setParams({
        date: addDaysToDateParam(date, -1),
      });
    }
  };

  const handleNext = () => {
    if (type === "mes") {
      setParams({ date: addMonthsToDateParam(date, 1) });
    } else {
      setParams({
        date: addDaysToDateParam(date, 1),
      });
    }
  };

  const handleToday = () => {
    setParams({ date: toDateParam(new Date()) });
  };

  const handleEventCreate = (startTime: Date) => {
    console.log("Creating new event at:", startTime); // Debug log

    // Snap to 15-minute intervals
    const minutes = startTime.getMinutes();
    const remainder = minutes % 15;
    if (remainder !== 0) {
      if (remainder < 7.5) {
        // Round down to nearest 15 min
        startTime.setMinutes(minutes - remainder);
      } else {
        // Round up to nearest 15 min
        startTime.setMinutes(minutes + (15 - remainder));
      }
      startTime.setSeconds(0);
      startTime.setMilliseconds(0);
    }

    const newEvent: CalendarEvent = {
      allDay: false,
      end: addHoursToDate(startTime, 1),
      id: "",
      start: startTime,
      title: "",
    };
    setSelectedEvent(newEvent);
    setIsEventDialogOpen(true);
  };

  const handleEventSave = (event: CalendarEvent) => {
    if (event.id) {
      onEventUpdate?.(event);
      // Show toast notification when an event is updated
      toast(`Event "${event.title}" updated`, {
        description: format(new Date(event.start), "MMM d, yyyy"),
        position: "bottom-left",
      });
    } else {
      onEventAdd?.({
        ...event,
        id: Math.random().toString(36).substring(2, 11),
      });
      // Show toast notification when an event is added
      toast(`Event "${event.title}" added`, {
        description: format(new Date(event.start), "MMM d, yyyy"),
        position: "bottom-left",
      });
    }
    setIsEventDialogOpen(false);
    setSelectedEvent(null);
  };

  const handleEventDelete = (eventId: string) => {
    const deletedEvent = events.find((e) => e.id === eventId);
    onEventDelete?.(eventId);
    setIsEventDialogOpen(false);
    setSelectedEvent(null);

    // Show toast notification when an event is deleted
    if (deletedEvent) {
      toast(`Event "${deletedEvent.title}" deleted`, {
        description: format(new Date(deletedEvent.start), "MMM d, yyyy"),
        position: "bottom-left",
      });
    }
  };

  const handleEventUpdate = (updatedEvent: CalendarEvent) => {
    onEventUpdate?.(updatedEvent);

    // Show toast notification when an event is updated via drag and drop
    toast(`Event "${updatedEvent.title}" moved`, {
      description: format(new Date(updatedEvent.start), "MMM d, yyyy"),
      position: "bottom-left",
    });
  };

  const viewTitle = useMemo(() => {
    if (view === "month") {
      return format(hoy, "MMMM yyyy");
    }
    if (view === "agenda") {
      // Show the month range for agenda view
      const start = hoy;
      const end = addDays(hoy, AgendaDaysToShow - 1);

      if (isSameMonth(start, end)) {
        return format(start, "MMMM yyyy");
      }
      return `${format(start, "MMM", { locale: es })} - ${format(end, "MMM yyyy", { locale: es })}`;
    }
    return format(hoy, "MMMM yyyy");
  }, [hoy, view]);

  return (
    <div
      className="flex flex-col has-data-[slot=month-view]:flex-1 col-span-2"
      style={
        {
          "--event-gap": `${EventGap}px`,
          "--event-height": `${EventHeight}px`,
          "--week-cells-height": `${WeekCellsHeight}px`,
        } as React.CSSProperties
      }
    >
      <CalendarDndProvider onEventUpdate={handleEventUpdate}>
        <div className={cn("flex items-center justify-between", className)}>
          <div className="flex items-center gap-1 sm:gap-4">
            <Button onClick={handleToday} variant="outline">
              Hoy
            </Button>
            <div className="flex items-center">
              <Button
                aria-label="Previous"
                isDisabled={isPending}
                onClick={handlePrevious}
                isIconOnly
                variant="ghost"
                size="sm"
              >
                <ChevronLeftIcon aria-hidden="true" size={16} />
              </Button>
              <Button
                aria-label="Next"
                isDisabled={isPending}
                onClick={handleNext}
                isIconOnly
                variant="ghost"
                size="sm"
              >
                <ChevronRightIcon aria-hidden="true" size={16} />
              </Button>
            </div>
            <h2 className="font-semibold text-sm sm:text-lg md:text-xl">
              {viewTitle}
            </h2>
          </div>
          {/*  <Select placeholder="">
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item onClick={() => setView("agenda")}>
                  Agenda
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item onClick={() => setView("month")}>
                  Mes
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select> */}
        </div>

        <div className="flex flex-1 flex-col">
          {/* {type === "mes" && (
            <MonthView
              currentDate={hoy}
              events={events}
              onEventCreate={handleEventCreate}
              onEventSelect={handleEventSelect}
            />
          )} */}
          {type === "agenda" && (
            <AgendaView
              currentDate={hoy}
              events={events}
              onEventSelect={onEventUpdate}
            />
          )}
        </div>

        <EventDialog
          event={selectedEvent}
          isOpen={isEventDialogOpen}
          onClose={() => {
            setIsEventDialogOpen(false);
            setSelectedEvent(null);
          }}
          onDelete={handleEventDelete}
          onSave={handleEventSave}
        />
      </CalendarDndProvider>
    </div>
  );
}
