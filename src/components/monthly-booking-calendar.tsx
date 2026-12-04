"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Vehicle = {
  id: string;
  plateNumber: string;
  make: string;
  model: string;
  vehicleType: string;
  status: string;
};

type Booking = {
  id: string;
  code: string | null;
  status: string;
  pickupAt: string;
  returnAt: string;
  vehicleId: string | null;
  customer: { firstName: string; lastName: string };
};

const WEEKDAYS = ["Δευ", "Τρί", "Τετ", "Πέμ", "Παρ", "Σάβ", "Κυρ"];

const BAR_COLORS = [
  "bg-emerald-500 hover:bg-emerald-600 text-white",
  "bg-sky-500 hover:bg-sky-600 text-white",
  "bg-rose-500 hover:bg-rose-600 text-white",
  "bg-indigo-500 hover:bg-indigo-600 text-white",
  "bg-amber-500 hover:bg-amber-600 text-white",
  "bg-teal-600 hover:bg-teal-700 text-white",
  "bg-violet-500 hover:bg-violet-600 text-white",
];

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function colorForVehicle(key: string) {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return BAR_COLORS[Math.abs(hash) % BAR_COLORS.length];
}

export function MonthlyBookingCalendar({
  vehicles,
  bookings,
}: {
  vehicles: Vehicle[];
  bookings: Booking[];
}) {
  const today = startOfDay(new Date());
  const [monthDate, setMonthDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const vehicleMap = useMemo(() => {
    const m = new Map<string, Vehicle>();
    for (const v of vehicles) m.set(v.id, v);
    return m;
  }, [vehicles]);

  const monthLabel = useMemo(() => {
    const label = monthDate.toLocaleDateString("el-GR", {
      month: "long",
      year: "numeric",
    });
    return label.charAt(0).toUpperCase() + label.slice(1);
  }, [monthDate]);

  // Build 5 or 6 week rows (Monday -> Sunday)
  const weeks = useMemo(() => {
    const firstOfMonth = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth(),
      1
    );
    const dayOfWeek = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
    const gridStart = addDays(firstOfMonth, -dayOfWeek);
    const rows: Date[][] = [];
    for (let w = 0; w < 6; w++) {
      const week = Array.from({ length: 7 }, (_, d) =>
        addDays(gridStart, w * 7 + d)
      );
      if (
        w === 5 &&
        week[0].getMonth() !== monthDate.getMonth() &&
        week[6].getMonth() !== monthDate.getMonth()
      ) {
        break;
      }
      rows.push(week);
    }
    return rows;
  }, [monthDate]);

  const activeBookings = useMemo(
    () =>
      bookings.filter(
        (b) => b.status !== "CANCELLED" && b.status !== "NO_SHOW"
      ),
    [bookings]
  );

  const monthBookingsCount = useMemo(() => {
    const mStart = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth(),
      1
    ).getTime();
    const mEnd = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth() + 1,
      1
    ).getTime();
    return activeBookings.filter((b) => {
      const p = startOfDay(new Date(b.pickupAt)).getTime();
      const r = addDays(startOfDay(new Date(b.returnAt)), 1).getTime();
      return p < mEnd && r > mStart;
    }).length;
  }, [activeBookings, monthDate]);

  const nearestBookingMonth = useMemo(() => {
    if (monthBookingsCount > 0 || activeBookings.length === 0) return null;
    const sorted = [...activeBookings].sort(
      (a, b) => new Date(a.pickupAt).getTime() - new Date(b.pickupAt).getTime()
    );
    const upcoming =
      sorted.find((b) => new Date(b.returnAt).getTime() >= today.getTime()) ||
      sorted[sorted.length - 1];
    const d = new Date(upcoming.pickupAt);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }, [activeBookings, monthBookingsCount, today]);

  function prevMonth() {
    setMonthDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }
  function nextMonth() {
    setMonthDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }
  function goToday() {
    setMonthDate(new Date(today.getFullYear(), today.getMonth(), 1));
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-sm text-foreground hover:bg-slate-50"
          aria-label="Προηγούμενος μήνας"
        >
          ‹
        </button>
        <div className="flex items-center gap-3">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {monthLabel}
          </h2>
          <button
            type="button"
            onClick={goToday}
            className="rounded-full border border-border px-2.5 py-1 text-xs text-muted hover:bg-slate-50 hover:text-foreground"
          >
            Σήμερα
          </button>
        </div>
        <button
          type="button"
          onClick={nextMonth}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-sm text-foreground hover:bg-slate-50"
          aria-label="Επόμενος μήνας"
        >
          ›
        </button>
      </div>

      {/* Weekday pill header */}
      <div className="mb-3 grid grid-cols-7 rounded-xl bg-slate-100/90 py-2 text-center text-xs font-semibold text-slate-600">
        {WEEKDAYS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {monthBookingsCount === 0 ? (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
          <span>
            Δεν υπάρχουν κρατήσεις για τον μήνα <strong>{monthLabel}</strong>.
          </span>
          {nearestBookingMonth ? (
            <button
              type="button"
              onClick={() => setMonthDate(nearestBookingMonth)}
              className="rounded-md bg-amber-600 px-2.5 py-1 font-medium text-white hover:bg-amber-700"
            >
              Μετάβαση σε μήνα με κρατήσεις (
              {nearestBookingMonth.toLocaleDateString("el-GR", {
                month: "long",
                year: "numeric",
              })}
              )
            </button>
          ) : (
            <Link
              href="/bookings/new"
              className="rounded-md bg-accent px-2.5 py-1 font-medium text-white hover:bg-accent-dark"
            >
              + Νέα κράτηση
            </Link>
          )}
        </div>
      ) : null}

      {/* Week rows with pill bars */}
      <div className="divide-y divide-slate-100">
        {weeks.map((week, wIdx) => {
          const weekStart = week[0].getTime();
          const weekEnd = addDays(week[6], 1).getTime();

          // Compute booking bars overlapping this week
          type Bar = {
            booking: Booking;
            startCol: number; // 0..6
            endCol: number; // 0..6
            startsHere: boolean;
            endsHere: boolean;
            label: string;
            colorClass: string;
          };

          const bars: Bar[] = [];
          for (const b of activeBookings) {
            const p = startOfDay(new Date(b.pickupAt)).getTime();
            const r = startOfDay(new Date(b.returnAt)).getTime();
            const rEnd = Math.max(p + 86400000, r + 86400000);
            if (p >= weekEnd || rEnd <= weekStart) continue;

            const startCol = Math.max(
              0,
              Math.floor((p - weekStart) / 86400000)
            );
            const endCol = Math.min(
              6,
              Math.max(startCol, Math.floor((r - weekStart) / 86400000))
            );
            const veh = b.vehicleId ? vehicleMap.get(b.vehicleId) : null;
            const label = veh
              ? `${veh.make} ${veh.model}`
              : `${b.customer.firstName} ${b.customer.lastName}`;
            bars.push({
              booking: b,
              startCol,
              endCol,
              startsHere: p >= weekStart,
              endsHere: r <= week[6].getTime(),
              label,
              colorClass: colorForVehicle(b.vehicleId || b.id),
            });
          }

          // Pack bars into non-overlapping lanes
          const lanes: Bar[][] = [];
          bars.sort((a, b) => a.startCol - b.startCol || b.endCol - a.endCol);
          for (const bar of bars) {
            let placed = false;
            for (const lane of lanes) {
              const last = lane[lane.length - 1];
              if (last.endCol < bar.startCol) {
                lane.push(bar);
                placed = true;
                break;
              }
            }
            if (!placed) lanes.push([bar]);
          }

          return (
            <div key={wIdx} className="py-2.5">
              {/* Day numbers */}
              <div className="mb-1.5 grid grid-cols-7 text-center text-sm">
                {week.map((day) => {
                  const isCurrentMonth =
                    day.getMonth() === monthDate.getMonth();
                  const isToday = day.getTime() === today.getTime();
                  return (
                    <div key={day.toISOString()} className="flex justify-center">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium ${
                          isToday
                            ? "bg-accent text-white"
                            : isCurrentMonth
                              ? "text-foreground"
                              : "text-slate-300"
                        }`}
                      >
                        {day.getDate()}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Pill bars */}
              <div className="space-y-1.5">
                {lanes.length === 0 ? (
                  <div className="h-5" />
                ) : (
                  lanes.map((lane, lIdx) => (
                    <div
                      key={lIdx}
                      className="grid grid-cols-7 items-center gap-y-1"
                    >
                      {lane.map((bar) => {
                        const colStart = bar.startCol + 1;
                        const span = bar.endCol - bar.startCol + 1;
                        const veh = bar.booking.vehicleId
                          ? vehicleMap.get(bar.booking.vehicleId)
                          : null;
                        return (
                          <Link
                            key={bar.booking.id}
                            href={`/bookings/${bar.booking.id}`}
                            style={{
                              gridColumn: `${colStart} / span ${span}`,
                            }}
                            title={`${bar.label}${veh ? ` (${veh.plateNumber})` : ""} · ${bar.booking.customer.firstName} ${bar.booking.customer.lastName}`}
                            className={`mx-0.5 block truncate px-3 py-1 text-xs font-semibold shadow-xs transition ${
                              bar.colorClass
                            } ${bar.startsHere ? "rounded-l-full" : "rounded-l-none"} ${
                              bar.endsHere ? "rounded-r-full" : "rounded-r-none"
                            }`}
                          >
                            {bar.label}
                            <span className="ml-1.5 font-normal opacity-85">
                              · {bar.booking.customer.lastName}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
