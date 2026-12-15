export interface DemoWindow {
  start: string;
  end: string;
  label: string;
  available: boolean;
  /** False when the visit would run past the day's cutoff. */
  fits?: boolean;
  /** Staging windows are labeled demo and are never written to Urable. */
  demo: true;
}

export interface DemoDay {
  date: string;
  windows: DemoWindow[];
}

export const demoAvailabilityLabel =
  'Demo availability for this preview. Windows follow the shop’s arrival times. Nothing is written to Urable, and live jobs are not blocking these slots.';

export function earliestDemoWindows(days: DemoDay[], limit = 4): DemoWindow[] {
  const open = days.flatMap((day) => day.windows.filter((window) => window.available));
  return open.slice(0, limit);
}

/** One job at a time. Bailey, 2026-12-15. Slot times are unchanged. */
export const demoCrewCapacity = {
  crews: 1,
  concurrentJobs: 1,
  source: 'bailey_2026-12-15' as const,
};
