import type { Shipment, ShipmentStatus } from "@prisma/client";

// The rider's pin is only shared while the parcel is on the move.
export const LIVE: ShipmentStatus[] = ["PICKED_UP", "IN_TRANSIT", "OUT_FOR_DELIVERY"];

const pt = (lat: number | null, lon: number | null) => (lat != null && lon != null ? { lat, lon } : null);

export function liveData(s: Shipment) {
  const live = LIVE.includes(s.status);
  return {
    live,
    status: s.status as string,
    rider: live ? pt(s.lastLat, s.lastLon) : null,
    pickup: live ? pt(s.pickupLat, s.pickupLon) : null,
    drop: live ? pt(s.dropLat, s.dropLon) : null,
  };
}

export type LiveData = ReturnType<typeof liveData>;
