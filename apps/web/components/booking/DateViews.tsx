'use client';

import { useMemo, useState } from 'react';
import { schedule } from '@bam/db/catalog';
import { addCivilDays, formatCivilDate } from '@bam/booking-core/time';
import { choiceOffClass, choiceOnClass } from '@/components/design';
import { Skeleton } from '@/components/Skeleton';
import {
  arrivalStartLabel,
  arrivalVarianceNote,
  classifyArrivalDay,
  mondayOnOrBefore,
  weekdayAbbrev,
  type DayAvailability,
} from '@/lib/arrival-week';
import type { DemoDay, DemoWindow } from '@/lib/demo-availability';

type View = 'month' | 'week' | 'day';

function civilLabel(date: string, options: Intl.DateTimeFormatOptions): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(
    new Date(Date.UTC(year ?? 2026, (month ?? 1) - 1, day ?? 1, 12)),
  );
}

const weekdayHeadings = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const weekdayType = 'font-sans text-[10px] font-semibold uppercase leading-none';

function rangeLabel(start: string, end: string): string {
  return `${civilLabel(start, { month: 'short', day: 'numeric' })} – ${civilLabel(end, { month: 'short', day: 'numeric' })}`;
}

export function DateViews({
  days,
  loading,
  picked,
  setPicked,
  pending,
}: {
  days: DemoDay[];
  loading: boolean;
  picked: DemoWindow | null;
  setPicked: (window: DemoWindow) => void;
  pending: boolean;
}) {
  const timeZone = schedule.timeZone;
  const now = useMemo(() => new Date(), []);
  const today = formatCivilDate(now, timeZone);
  const [view, setView] = useState<View>('week');
  const [cursor, setCursor] = useState(today);
  const [selected, setSelected] = useState<string | null>(null);

  const mark = (date: string): DayAvailability =>
    classifyArrivalDay({
      date,
      now,
      timeZone,
      leadTimeDays: schedule.leadTimeDays ?? 0,
      horizonDays: schedule.horizonDays ?? 21,
      openWeekdays: schedule.openWeekdays,
      blackoutDates: schedule.blackoutDates ?? [],
      days,
    });

  const weekStart = mondayOnOrBefore(cursor, timeZone);
  const monthStart = `${cursor.slice(0, 8)}01`;
  const monthGridStart = mondayOnOrBefore(monthStart, timeZone);
  const shownDate = view === 'day' ? cursor : (selected ?? firstOpen(days, mark, today));
  const shown = days.find((day) => day.date === shownDate);

  if (loading) {
    return (
      <div className="grid gap-3" aria-busy="true" aria-label="Loading availability">
        <Skeleton className="h-11 w-full rounded-full" />
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }, (_, index) => (
            <Skeleton key={index} className="h-14" />
          ))}
        </div>
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  return (
    <div className="content-reveal grid gap-4">
      <div className="grid grid-cols-3 gap-1 rounded-full bg-paper p-1" role="tablist" aria-label="Calendar view">
        {(['month', 'week', 'day'] as const).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={view === item}
            className={`min-h-11 rounded-full text-sm font-semibold capitalize ${view === item ? choiceOnClass : 'text-ink'}`}
            onClick={() => setView(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {view === 'month' ? (
        <MonthGrid
          cursor={cursor}
          gridStart={monthGridStart}
          mark={mark}
          selected={shownDate}
          onPrev={() => setCursor(addMonths(cursor, -1))}
          onNext={() => setCursor(addMonths(cursor, 1))}
          onPick={(date) => {
            setSelected(date);
            setCursor(date);
          }}
        />
      ) : null}
      {view === 'week' ? (
        <WeekRow
          weekStart={weekStart}
          mark={mark}
          selected={shownDate}
          onPrev={() => setCursor(addCivilDays(weekStart, -7))}
          onNext={() => setCursor(addCivilDays(weekStart, 7))}
          prevDisabled={weekStart <= mondayOnOrBefore(today, timeZone)}
          onPick={(date) => {
            setSelected(date);
            setCursor(date);
          }}
        />
      ) : null}
      {view === 'day' ? (
        <DayPager
          date={cursor}
          mark={mark(cursor)}
          onPrev={() => setCursor(addCivilDays(cursor, -1))}
          onNext={() => setCursor(addCivilDays(cursor, 1))}
          prevDisabled={cursor <= today}
          onJump={() => {
            const next = firstOpen(days, mark, addCivilDays(cursor, 1));
            if (next) setCursor(next);
          }}
        />
      ) : null}
      {shown && mark(shown.date) === 'open' ? (
        <div role="radiogroup" aria-label="Arrival time" className="grid gap-2">
          {shown.windows.map((window) => {
            const on = picked?.start === window.start;
            const label = arrivalStartLabel(window.start, timeZone);
            return (
              <button
                key={window.start}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={!window.available || pending}
                className={`min-h-12 w-full rounded-2xl px-4 text-left ${on ? choiceOnClass : choiceOffClass} disabled:opacity-40`}
                onClick={() => setPicked(window)}
              >
                <span className="font-semibold">
                  {civilLabel(shown.date, { weekday: 'short' })} · {label}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-sm" role="status">
          {view === 'day' ? 'No openings this day.' : 'Choose an open day.'}
        </p>
      )}
      {shown && mark(shown.date) === 'open' ? (
        <p className="font-sans text-sm leading-relaxed">{arrivalVarianceNote}</p>
      ) : null}
    </div>
  );
}

function firstOpen(
  days: DemoDay[],
  mark: (date: string) => DayAvailability,
  from: string,
): string | null {
  return days.find((day) => day.date >= from && mark(day.date) === 'open')?.date ?? null;
}

function addMonths(date: string, count: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year ?? 2026, (month ?? 1) - 1 + count, 1, 12));
  const y = next.getUTCFullYear();
  const m = String(next.getUTCMonth() + 1).padStart(2, '0');
  const last = new Date(Date.UTC(y, next.getUTCMonth() + 1, 0, 12)).getUTCDate();
  const d = String(Math.min(day ?? 1, last)).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function MonthGrid({
  cursor,
  gridStart,
  mark,
  selected,
  onPrev,
  onNext,
  onPick,
}: {
  cursor: string;
  gridStart: string;
  mark: (date: string) => DayAvailability;
  selected: string | null;
  onPrev: () => void;
  onNext: () => void;
  onPick: (date: string) => void;
}) {
  const cells = Array.from({ length: 42 }, (_, index) => addCivilDays(gridStart, index));
  return (
    <div className="grid gap-2">
      <Pager
        label={civilLabel(cursor, { month: 'long', year: 'numeric' })}
        onPrev={onPrev}
        onNext={onNext}
        prevLabel="Previous month"
        nextLabel="Next month"
      />
      <div className={`grid grid-cols-7 gap-1 text-center text-ink/45 ${weekdayType}`}>
        {weekdayHeadings.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div role="radiogroup" aria-label="Days" className="grid grid-cols-7 gap-1">
        {cells.map((date) => (
          <DayCell key={date} date={date} inMonth={date.slice(0, 7) === cursor.slice(0, 7)} mark={mark(date)} selected={selected === date} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}

function WeekRow({
  weekStart,
  mark,
  selected,
  onPrev,
  onNext,
  prevDisabled,
  onPick,
}: {
  weekStart: string;
  mark: (date: string) => DayAvailability;
  selected: string | null;
  onPrev: () => void;
  onNext: () => void;
  prevDisabled: boolean;
  onPick: (date: string) => void;
}) {
  return (
    <div className="grid gap-2">
      <Pager
        label={rangeLabel(weekStart, addCivilDays(weekStart, 6))}
        onPrev={onPrev}
        onNext={onNext}
        prevLabel="Previous week"
        nextLabel="Next week"
        prevDisabled={prevDisabled}
      />
      <div role="radiogroup" aria-label="Days" className="grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, index) => addCivilDays(weekStart, index)).map((date) => (
          <DayCell
            key={date}
            date={date}
            inMonth
            weekday={weekdayAbbrev(date, schedule.timeZone)}
            mark={mark(date)}
            selected={selected === date}
            onPick={onPick}
          />
        ))}
      </div>
    </div>
  );
}

function DayPager({
  date,
  mark,
  onPrev,
  onNext,
  prevDisabled,
  onJump,
}: {
  date: string;
  mark: DayAvailability;
  onPrev: () => void;
  onNext: () => void;
  prevDisabled: boolean;
  onJump: () => void;
}) {
  return (
    <div className="grid gap-3">
      <Pager
        label={
          <span className="block">
            <span className={`block text-ink/45 ${weekdayType}`}>
              {weekdayAbbrev(date, schedule.timeZone)}
            </span>
            <span className="mt-0.5 block text-sm font-semibold normal-case">
              {civilLabel(date, { month: 'long', day: 'numeric' })}
            </span>
          </span>
        }
        onPrev={onPrev}
        onNext={onNext}
        prevLabel="Previous day"
        nextLabel="Next day"
        prevDisabled={prevDisabled}
      />
      {mark === 'open' ? null : (
        <div className="rounded-3xl border border-line bg-paper p-4 text-sm">
          <p>No openings this day.</p>
          <button type="button" className="mt-3 font-semibold text-pine underline" onClick={onJump}>
            Next available day
          </button>
        </div>
      )}
    </div>
  );
}

function Pager({
  label,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  prevDisabled = false,
}: {
  label: React.ReactNode;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  prevDisabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label={prevLabel} disabled={prevDisabled} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper text-lg disabled:opacity-40" onClick={onPrev}>
        ‹
      </button>
      <p className="flex-1 text-center text-sm font-semibold">{label}</p>
      <button type="button" aria-label={nextLabel} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper text-lg" onClick={onNext}>
        ›
      </button>
    </div>
  );
}

function DayCell({
  date,
  inMonth,
  weekday,
  mark,
  selected,
  onPick,
}: {
  date: string;
  inMonth: boolean;
  weekday?: string;
  mark: DayAvailability;
  selected: boolean;
  onPick: (date: string) => void;
}) {
  const day = Number(date.slice(8, 10));
  const open = mark === 'open';
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={`${civilLabel(date, { weekday: 'short', month: 'short', day: 'numeric' })} ${mark}`}
      disabled={!open}
      className={`flex min-h-14 flex-col items-center justify-center overflow-hidden rounded-xl px-0.5 text-sm leading-none ${
        selected ? choiceOnClass : open ? choiceOffClass : 'border border-line bg-paper'
      } ${inMonth ? '' : 'opacity-40'}`}
      onClick={() => onPick(date)}
    >
      {weekday ? (
        <span className={`${weekdayType} ${selected ? 'text-paper' : 'text-ink/45'}`}>{weekday}</span>
      ) : null}
      <span className={`font-semibold ${open || selected ? '' : 'text-ink/50'}`}>{day}</span>
      {mark === 'open' ? null : (
        <span className="text-[10px] font-semibold uppercase leading-none text-ink/70">
          {mark === 'full' ? 'Full' : 'Closed'}
        </span>
      )}
    </button>
  );
}
