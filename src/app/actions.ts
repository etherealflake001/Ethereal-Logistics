"use server";

import { randomBytes } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { ShipmentStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { createSession, destroySession, getUser, homeFor, requireUser } from "@/lib/session";
import { calcPrice, SAME_DAY_MAX_KM, SERVICES, type ServiceKey } from "@/lib/pricing";
import { routeInfo } from "@/lib/distance";
import { STEPS } from "@/lib/status";

type FormState =
  | { error?: string; ok?: string; quote?: { km: number; price: number }; values?: Record<string, string> }
  | undefined;

const val = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function register(_: FormState, fd: FormData): Promise<FormState> {
  const values = { name: val(fd, "name"), email: val(fd, "email").toLowerCase() };
  const password = String(fd.get("password") ?? "");
  const code = val(fd, "code");
  if (!values.name || !values.email.includes("@")) return { error: "Enter your name and a valid email.", values };
  if (password.length < 8) return { error: "Use a password with at least 8 characters.", values };
  if (code && code !== process.env.STAFF_ACCESS_CODE)
    return { error: "That staff code is not valid. Leave it empty if you are a customer.", values };
  if (await db.user.findUnique({ where: { email: values.email } }))
    return { error: "An account with this email already exists. Log in instead.", values };
  const user = await db.user.create({
    data: { ...values, passwordHash: await hash(password, 10), role: code ? "STAFF" : "CUSTOMER" },
  });
  await createSession(user.id);
  redirect(homeFor(user.role));
}

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = val(fd, "email").toLowerCase();
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await compare(String(fd.get("password") ?? ""), user.passwordHash)))
    return { error: "Email or password is incorrect.", values: { email } };
  await createSession(user.id);
  const next = val(fd, "next");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : homeFor(user.role));
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function bookShipment(_: FormState, fd: FormData): Promise<FormState> {
  const values = {
    pickup: val(fd, "pickup"),
    dropoff: val(fd, "dropoff"),
    weight: val(fd, "weight"),
    service: val(fd, "service") || "standard",
  };
  const kg = Number(values.weight);
  if (!values.pickup || !values.dropoff) return { error: "Enter both the pickup and drop-off addresses.", values };
  if (!(kg > 0 && kg <= 1000)) return { error: "Enter a weight between 0.1 and 1000 kg.", values };
  if (!Object.hasOwn(SERVICES, values.service)) return { error: "Choose a service.", values };

  let info: Awaited<ReturnType<typeof routeInfo>>;
  try {
    info = await routeInfo(values.pickup, values.dropoff);
  } catch (e) {
    return { error: (e as Error).message, values };
  }
  if (values.service === "sameday" && info.km > SAME_DAY_MAX_KM)
    return { error: `Same day delivery is only available within about ${SAME_DAY_MAX_KM} km. Choose Express or Standard for this route.`, values };
  const price = calcPrice(info.km, kg, values.service as ServiceKey);
  if (val(fd, "intent") !== "book") return { quote: { km: info.km, price }, values };

  const user = await getUser();
  if (!user) redirect("/login?next=/book");
  const trackingId = "ETH-" + randomBytes(4).toString("hex").toUpperCase();
  await db.shipment.create({
    data: {
      trackingId,
      userId: user.id,
      pickup: values.pickup,
      dropoff: values.dropoff,
      pickupLat: info.from.lat,
      pickupLon: info.from.lon,
      dropLat: info.to.lat,
      dropLon: info.to.lon,
      weightKg: kg,
      service: values.service,
      distanceKm: info.km,
      price,
    },
  });
  redirect(`/pay/${trackingId}`);
}

// Staff can set any paid shipment. Riders can only update their own jobs.
export async function setStatus(fd: FormData) {
  const user = await getUser();
  if (!user || user.role === "CUSTOMER") return;
  const status = val(fd, "status");
  if (!(STEPS as readonly string[]).includes(status)) return;
  if (user.role === "RIDER" && status === "PAID") return;
  await db.shipment.updateMany({
    where: {
      id: val(fd, "id"),
      status: { not: "PENDING_PAYMENT" },
      ...(user.role === "RIDER" ? { riderId: user.id } : {}),
    },
    data: { status: status as ShipmentStatus },
  });
  revalidatePath("/staff");
  revalidatePath("/rider");
}

export async function createRider(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("STAFF");
  const name = val(fd, "name");
  const email = val(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!name || !email.includes("@")) return { error: "Enter the rider's name and a valid email." };
  if (password.length < 8) return { error: "Use a starting password with at least 8 characters." };
  if (await db.user.findUnique({ where: { email } })) return { error: "An account with this email already exists." };
  await db.user.create({ data: { name, email, passwordHash: await hash(password, 10), role: "RIDER" } });
  revalidatePath("/staff");
  return { ok: `Rider added. ${name} can log in with this email and password.` };
}

export async function assignRider(fd: FormData) {
  await requireUser("STAFF");
  const riderId = val(fd, "riderId");
  if (riderId && !(await db.user.findFirst({ where: { id: riderId, role: "RIDER" } }))) return;
  await db.shipment.updateMany({
    where: { id: val(fd, "id"), status: { not: "PENDING_PAYMENT" } },
    data: { riderId: riderId || null },
  });
  revalidatePath("/staff");
  revalidatePath("/rider");
}
