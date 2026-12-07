// Demo rates in naira. A city rate for the first 25 km, a cheaper long-distance rate after that.
export const RATES = { base: 1000, cityKm: 100, cityLimitKm: 25, longKm: 12, perKg: 100 };
export const SAME_DAY_MAX_KM = 40;

export const SERVICES = {
  standard: { label: "Standard (2 to 5 days)", mult: 1 },
  express: { label: "Express (1 to 2 days)", mult: 1.5 },
  sameday: { label: "Same day (within 40 km)", mult: 2 },
} as const;

export type ServiceKey = keyof typeof SERVICES;

export function calcPrice(km: number, kg: number, service: ServiceKey) {
  const city = Math.min(km, RATES.cityLimitKm);
  const long = Math.max(0, km - RATES.cityLimitKm);
  const raw = RATES.base + RATES.cityKm * city + RATES.longKm * long + RATES.perKg * kg;
  return Math.round((raw * SERVICES[service].mult) / 50) * 50;
}

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
