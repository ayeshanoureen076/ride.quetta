// Simple deterministic fare estimator for Quetta rickshaws.
// Base fare + per-km rate. Distance is mocked from the string length of
// addresses to keep the demo deterministic without a maps API.
export const RIDE_TYPES = [
  { id: "standard", label: "Standard Rickshaw", multiplier: 1, eta: "5-8 min" },
  { id: "shared", label: "Shared Ride", multiplier: 0.7, eta: "8-12 min" },
  { id: "premium", label: "Premium (AC)", multiplier: 1.4, eta: "4-6 min" },
] as const;

export type RideTypeId = (typeof RIDE_TYPES)[number]["id"];

export function estimateDistanceKm(pickup: string, destination: string): number {
  if (!pickup || !destination) return 0;
  const seed = (pickup + "|" + destination).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return Math.max(1.2, Math.min(18, 2 + (seed % 130) / 10));
}

export function estimateFarePkr(distanceKm: number, type: RideTypeId = "standard"): number {
  const base = 80;
  const perKm = 35;
  const mult = RIDE_TYPES.find((t) => t.id === type)?.multiplier ?? 1;
  return Math.round((base + distanceKm * perKm) * mult);
}

export const QUETTA_AREAS = [
  "Jinnah Town",
  "Satellite Town",
  "Hazara Town",
  "Brewery Road",
  "Saryab Road",
  "Quetta Cantt",
  "Spinny Road",
  "Sariab Phatak",
  "Airport Road",
  "Liaquat Bazaar",
  "Kasi Road",
  "Quarry Road",
];
