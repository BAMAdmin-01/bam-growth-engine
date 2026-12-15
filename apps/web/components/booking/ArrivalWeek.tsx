'use client';

import { useEffect, useState } from 'react';
import { schedule } from '@bam/db/catalog';
import { addCivilDays, weekdayOfCivilDate } from '@bam/booking-core/time';
import {
  arrivalStartLabel,
  arrivalWeek,
  sundayOnOrBefore,
  weekRangeLabel,
} from '@/lib/arrival-week';
import type { DemoDay, DemoWindow } from '@/lib/demo-availability';

export function ArrivalWeek({
  days,
  acknowledged,
  onAcknowledge,
  pending,
  onBack,
  onContinue,
  embedded = false,
  onPick,
  pickedStart = null,
}: {
  days: DemoDay[];
  acknowledged: boolean;
  onAcknowledge: (value: boolean) => void;
  pending: boolean;
  onBack: () => void;
  onContinue: (window: DemoWindow) => void;
  /** Inside the booking footer. The page continue button confirms the time. */
  embedded?: boolean;
  onPick?: (window: DemoWindow) => void;
  pickedStart?: string | null;
}) {
  const timeZone = schedule.timeZone;
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  const currentWeek = sundayOnOrBefore(today, timeZone);
  const [weekStart, setWeekStart] = useState(currentWeek);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedStart, setSelectedStart] = useState<string | null>(null);

  useEffect(() => {
    if (selectedDate) return;
    const first = days.find((day) => day.windows.some((window) => window.available));
    if (!first) return;
    setSelectedDate(first.date);
    setWeekStart(addCivilDays(first.date, -weekdayOfCivilDate(first.date, timeZone)));
  }, [days, selectedDate, timeZone]);

  const tiles = arrivalWeek({
    weekStart,
    now: new Date(),
    timeZone,
    leadTimeDays: schedule.leadTimeDays ?? 0,
    horizonDays: schedule.horizonDays,
    openWeekdays: schedule.openWeekdays,
    blackoutDates: schedule.blackoutDates ?? [],
    days,
  });
  const selected = days.find((day) => day.date === selectedDate);
  const chosen = selected?.windows.find((window) => window.start === selectedStart) ?? null;

  return (
    <div className="grid gap-4">
      <p className="text-sm text-ink/80">Pick a day, then an arrival time.</p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous week"
          disabled={weekStart <= currentWeek}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-line text-lg disabled:opacity-40"
          onClick={() => setWeekStart((value) => addCivilDays(value, -7))}
        >
          ‹
        </button>
        <p className="flex-1 text-center text-sm font-semibold">{weekRangeLabel(weekStart)}</p>
        <button
          type="button"
          aria-label="Next week"
          disabled={
            addCivilDays(weekStart, 7) > addCivilDays(today, (schedule.horizonDays ?? 21) - 1)
          }
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-line text-lg disabled:opacity-40"
          onClick={() => setWeekStart((value) => addCivilDays(value, 7))}
        >
          ›
        </button>
      </div>
      <div role="radiogroup" aria-label="Days" className="grid grid-cols-7 gap-1">
        {tiles.map((tile) => {
          const on = tile.date === selectedDate;
          return (
            <button
              key={tile.date}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${tile.weekday} ${tile.day}${tile.note ? ` ${tile.note}` : ''}`}
              disabled={!tile.selectable}
              className={`flex min-h-11 flex-col items-center justify-center rounded-xl border px-0.5 leading-none ${
                on
                  ? 'border-pine bg-pine text-paper'
                  : tile.selectable
                    ? 'border-line bg-paper text-ink'
                    : 'border-line bg-paper text-ink/35'
              }`}
              onClick={() => {
                setSelectedDate(tile.date);
                setSelectedStart(null);
              }}
            >
              <span className="text-[10px] font-semibold uppercase">{tile.weekday}</span>
              <span className="text-base font-semibold">{tile.day}</span>
              {tile.note ? <span className="text-[10px]">{tile.note}</span> : null}
            </button>
          );
        })}
      </div>
      <p className="text-sm leading-relaxed">
        Your technician arrives within two hours of the time you pick.
      </p>
      {selected ? (
        <div role="radiogroup" aria-label="Arrival time" className="grid gap-2">
          {selected.windows.map((window) => {
            const on = window.start === (embedded ? pickedStart : selectedStart);
            const label = arrivalStartLabel(window.start, timeZone);
            const passed = new Date(window.start).getTime() <= Date.now();
            const note = window.available
              ? ''
              : passed
                ? 'Passed'
                : window.fits === false
                  ? ''
                  : 'Full';
            return (
              <button
                key={window.start}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={!window.available || pending}
                className={`min-h-12 w-full rounded-2xl border px-4 text-left shadow-sm ${
                  on ? 'border-pine bg-[#364E9B14]' : 'border-transparent bg-paper'
                } disabled:text-ink/35`}
                onClick={() => {
                  setSelectedStart(window.start);
                  onPick?.(window);
                }}
              >
                {on ? <span aria-hidden="true">✓ </span> : null}
                {label}
                {note ? ` · ${note}` : ''}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-sm" role="status">
          Choose an open day.
        </p>
      )}
      {embedded ? null : (
        <label className="flex min-h-11 items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={acknowledged}
            onChange={(event) => onAcknowledge(event.target.checked)}
          />
          <span>I understand that all appointments have a 2-hour arrival window.</span>
        </label>
      )}
      {embedded ? null : (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper px-4 py-3">
          <div className="mx-auto flex max-w-6xl items-center gap-3">
            <button
              type="button"
              aria-label="Back"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-line text-lg"
              onClick={onBack}
            >
              ←
            </button>
            <button
              type="button"
              className="min-h-12 flex-1 rounded-full bg-pine font-semibold uppercase tracking-wide text-paper disabled:opacity-40"
              disabled={!chosen || !acknowledged || pending}
              onClick={() => {
                if (chosen) onContinue(chosen);
              }}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
