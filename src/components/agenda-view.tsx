"use client";

import { addDays, format, isToday } from "date-fns";
import { es } from "date-fns/locale";
import { useMemo } from "react";

import {
  AgendaDaysToShow,
  EventItem,
  getCirugiasForDay,
} from "@/components/index";
import { CalendarOff } from "lucide-react";
import { Cirugia } from "@/app/(dashboard)/cirugias/types";

interface AgendaViewProps {
  currentDate: string;
  events: Cirugia[];
  onEventSelect: (cirugia: Cirugia) => void;
}

export function AgendaView({
  currentDate,
  events,
  onEventSelect,
}: AgendaViewProps) {
  // Show events for the next days based on constant
  const days = useMemo(() => {
    return Array.from({ length: AgendaDaysToShow }, (_, i) =>
      addDays(new Date(currentDate), i),
    );
  }, [currentDate]);

  const handleEventClick = (event: Cirugia) => {
    onEventSelect(event);
  };

  // Check if there are any days with events
  const hasEvents = days.some(
    (day) => getCirugiasForDay(events, day).length > 0,
  );

  return (
    <div>
      {!hasEvents ? (
        <div className="flex min-h-[70svh] flex-col items-center justify-center py-16 text-center">
          <CalendarOff className="mb-2 text-muted-foreground/50" size={32} />
          <h3 className="font-medium text-lg">Sin cirugías programadas</h3>
          <p className="text-muted-foreground">
            No hay cirugías programadas en este rango de tiempo.
          </p>
        </div>
      ) : (
        days.map((day) => {
          const dayEvents = getCirugiasForDay(events, day);

          if (dayEvents.length === 0) return null;

          return (
            <div
              className="relative my-8 border-border/70 border-t"
              key={day.toString()}
            >
              <span
                className="-top-3 absolute left-0 flex h-6 items-center bg-background pe-4 text-[10px] uppercase data-today:font-medium sm:pe-4 sm:text-xs"
                data-today={isToday(day) || undefined}
              >
                {format(day, "d MMM, EEEE", { locale: es })}
              </span>
              <div className="mt-6 space-y-2">
                {dayEvents.map((event) => (
                  <EventItem
                    event={event}
                    key={event.id}
                    onClick={() => handleEventClick(event)}
                    view="agenda"
                  />
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
