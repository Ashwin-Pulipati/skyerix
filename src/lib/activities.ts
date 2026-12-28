export interface Activity {
  readonly id: string;
  readonly label: string;
  readonly action: string;
  readonly hours: { readonly from: number; readonly to: number };
  readonly temperature: {
    readonly min: number;
    readonly max: number;
    readonly tolerance: number;
  };
  readonly wind: { readonly comfortable: number; readonly limit: number };
  readonly humidity?: { readonly comfortable: number; readonly limit: number };
  readonly needsDaylight: boolean;
}

export const ACTIVITIES = [
  {
    id: "running",
    label: "Running",
    action: "run",
    hours: { from: 6, to: 21 },
    temperature: { min: 5, max: 18, tolerance: 16 },
    wind: { comfortable: 5, limit: 14 },
    needsDaylight: false,
  },
  {
    id: "cycling",
    label: "Cycling",
    action: "cycle",
    hours: { from: 7, to: 20 },
    temperature: { min: 10, max: 24, tolerance: 14 },
    wind: { comfortable: 4, limit: 11 },
    needsDaylight: true,
  },
  {
    id: "picnic",
    label: "Picnic",
    action: "have a picnic",
    hours: { from: 10, to: 20 },
    temperature: { min: 18, max: 27, tolerance: 12 },
    wind: { comfortable: 4, limit: 10 },
    needsDaylight: true,
  },
  {
    id: "laundry",
    label: "Laundry",
    action: "dry laundry outside",
    hours: { from: 8, to: 19 },
    temperature: { min: 14, max: 38, tolerance: 14 },
    wind: { comfortable: 8, limit: 15 },
    humidity: { comfortable: 60, limit: 100 },
    needsDaylight: true,
  },
] as const satisfies readonly Activity[];

export type ActivityId = (typeof ACTIVITIES)[number]["id"];
