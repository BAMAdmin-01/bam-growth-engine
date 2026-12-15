export interface DemoWindow {
  start: string;
  end: string;
  label: string;
  available: boolean;
  /** Staging windows are labeled demo and are never written to Urable. */
  demo: true;
}

export interface DemoDay {
  date: string;
  windows: DemoWindow[];
}

export const demoAvailabilityLabel =
  'Demo availability for this preview. Nothing is written to Urable.';

export function earliestDemoWindows(days: DemoDay[], limit = 4): DemoWindow[] {
  const open = days.flatMap((day) => day.windows.filter((window) => window.available));
  return open.slice(0, limit);
}

/** Crew count is configuration, not a guessed technician list. */
export const demoCrewCapacity = {
  crews: null as number | null,
  source: 'needs_owner_input' as const,
};
