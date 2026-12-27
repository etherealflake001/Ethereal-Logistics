
"use server";

import { randomBytes } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { ShipmentStatus } from "@prisma/client";

import { db } from "@/lib/db";
import {
  createSession,
  destroySession,
  getUser,
  homeFor,
  requireUser,
} from "@/lib/session";
import {
  calcPrice,
  SAME_DAY_MAX_KM,
  SERVICES,
  type ServiceKey,
} from "@/lib/pricing";
import { routeInfo } from "@/lib/distance";
import { STEPS } from "@/lib/status";
import { sendEmail, welcomeEmail } from "@/lib/email";

type FormState =
  | {
      error?: string;
      ok?: string;
      quote?: { km: number; price: number };
      values?: Record<string, string>;
    }
  | undefined;

const val = (fd: FormData, k: string) =>
  String(fd.get(k) ?? "").trim();

// REGISTER
export async function register(
  _: FormState,
  fd: FormData
): Promise<FormState> {
  const values = {
    name: val(fd, "name"),
    email: val(fd, "email").toLowerCase(),
  };

  const password = String(fd.get("password") ?? "");
  const code = val(fd, "code");

  if (!values.name || !values.email.includes("@")) {
    return {
      error: "Enter your name and a valid email.",
      values,
    };
  }

  if (password.length < 8) {
    return {
      error: "Use a password with at least 8 characters.",
      values,
    };
  }

  if (code && code !== process.env.STAFF_ACCESS_CODE) {
    return {
      error:
        "That staff code is not valid. Leave it empty if you are a customer.",
      values,
    };
  }

  if (
    await db.user.findUnique({
      where: { email: values.email },
    })
  ) {
    return {
      error:
        "An account with this email already exists. Log in instead.",
      values,
    };
  }

  const user = await db.user.create({
    data: {
      ...values,
      passwordHash: await hash(password, 10),
      role: code ? "STAFF" : "CUSTOMER",
    },
  });

  await sendEmail({
    to: user.email,
    subject: "Welcome to Ethereal Logistics!",
    html: welcomeEmail(user.name),
  });

  await createSession(user.id);
  redirect(homeFor(user.role));
}

// LOGIN
export async function login(
  _: FormState,
  fd: FormData
): Promise<FormState> {
  const email = val(fd, "email").toLowerCase();

  const user = await db.user.findUnique({
    where: { email },
  });

  if (user && !user.passwordHash) {
    return {
      error:
        "This account signs in with Google. Choose Continue with Google.",
      values: { email },
    };
  }

  if (
    !user ||
    !user.passwordHash ||
    !(await compare(
      String(fd.get("password") ?? ""),
      user.passwordHash
    ))
  ) {
    return {
      error: "Email or password is incorrect.",
      values: { email },
    };
  }

  await createSession(user.id);

  const next = val(fd, "next");

  redirect(
    next.startsWith("/") && !next.startsWith("//")
      ? next
      : homeFor(user.role)
  );
}

// LOGOUT
export async function logout() {
  await destroySession();
  redirect("/");
}

// BOOK DOMESTIC SHIPMENT
export async function bookShipment(
  _: FormState,
  fd: FormData
): Promise<FormState> {
  const values = {
    pickup: val(fd, "pickup"),
    dropoff: val(fd, "dropoff"),
    weight: val(fd, "weight"),
    service: val(fd, "service") || "standard",
  };

  const kg = Number(values.weight);

  if (!values.pickup || !values.dropoff) {
    return {
      error: "Enter both the pickup and drop-off addresses.",
      values,
    };
  }

  if (!(kg > 0 && kg <= 1000)) {
    return {
      error: "Enter a weight between 0.1 and 1000 kg.",
      values,
    };
  }

  if (!Object.hasOwn(SERVICES, values.service)) {
    return {
      error: "Choose a service.",
      values,
    };
  }

  let info: Awaited<ReturnType<typeof routeInfo>>;

  try {
    info = await routeInfo(values.pickup, values.dropoff, val(fd, "pickupPin"), val(fd, "dropoffPin"));
  } catch (e) {
    return {
      error: (e as Error).message,
      values,
    };
  }

  if (
    values.service === "sameday" &&
    info.km > SAME_DAY_MAX_KM
  ) {
    return {
      error: `Same day delivery is only available within about ${SAME_DAY_MAX_KM} km. Choose Express or Standard for this route.`,
      values,
    };
  }

  const price = calcPrice(
    info.km,
    kg,
    values.service as ServiceKey
  );

  if (val(fd, "intent") !== "book") {
    return {
      quote: {
        km: info.km,
        price,
      },
      values,
    };
  }

  const user = await getUser();

  if (!user) {
    redirect("/login?next=/book");
  }

  const trackingId =
    "ETH-" + randomBytes(4).toString("hex").toUpperCase();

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

// UPDATE SHIPMENT STATUS
export async function setStatus(fd: FormData) {
  const user = await getUser();

  if (!user || user.role === "CUSTOMER") return;

  const id = val(fd, "id");
  const status = val(fd, "status");

  const targetIndex = STEPS.indexOf(
    status as (typeof STEPS)[number]
  );

  if (targetIndex === -1) return;

  const shipment = await db.shipment.findUnique({
    where: { id },
    select: {
      id: true,
      status: true,
      riderId: true,
    },
  });

  if (!shipment) return;

  const currentIndex = STEPS.indexOf(
    shipment.status as (typeof STEPS)[number]
  );

  if (
    currentIndex === -1 ||
    shipment.status === "DELIVERED"
  ) {
    return;
  }

  if (targetIndex <= currentIndex) return;

  if (user.role === "RIDER") {
    if (shipment.riderId !== user.id) return;
    if (targetIndex !== currentIndex + 1) return;
  }

  const result = await db.shipment.updateMany({
    where: {
      id,
      status: shipment.status,
      ...(user.role === "RIDER"
        ? { riderId: user.id }
        : {}),
    },
    data: {
      status: status as ShipmentStatus,
    },
  });

  if (result.count !== 1) return;

  revalidatePath("/staff");
  revalidatePath("/rider");
  revalidatePath("/dashboard");
}

// CREATE RIDER
export async function createRider(
  _: FormState,
  fd: FormData
): Promise<FormState> {
  await requireUser("STAFF");

  const name = val(fd, "name");
  const email = val(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");

  if (!name || !email.includes("@")) {
    return {
      error: "Enter the rider's name and a valid email.",
    };
  }

  if (password.length < 8) {
    return {
      error: "Use a starting password with at least 8 characters.",
    };
  }

  if (
    await db.user.findUnique({
      where: { email },
    })
  ) {
    return {
      error: "An account with this email already exists.",
    };
  }

  await db.user.create({
    data: {
      name,
      email,
      passwordHash: await hash(password, 10),
      role: "RIDER",
    },
  });

  revalidatePath("/staff");

  return {
    ok: `Rider added. ${name} can log in with this email and password.`,
  };
}

// ASSIGN RIDER
export async function assignRider(fd: FormData) {
  await requireUser("STAFF");

  const id = val(fd, "id");
  const riderId = val(fd, "riderId");

  if (riderId) {
    const rider = await db.user.findFirst({
      where: {
        id: riderId,
        role: "RIDER",
      },
      select: {
        id: true,
      },
    });

    if (!rider) return;
  }

  const result = await db.shipment.updateMany({
    where: {
      id,
      status: {
        in: [...STEPS.slice(0, -1)],
      },
    },
    data: {
      riderId: riderId || null,
    },
  });

  if (result.count !== 1) return;

  revalidatePath("/staff");
  revalidatePath("/rider");
  revalidatePath("/dashboard");
}

// REQUEST INTERNATIONAL SHIPPING QUOTE
export async function requestInternationalQuote(
  _: FormState,
  fd: FormData
): Promise<FormState> {
  const values = {
    originCountry: val(fd, "originCountry"),
    originRegion: val(fd, "originRegion"),
    originCity: val(fd, "originCity"),
    originAddress: val(fd, "originAddress"),
    originPostalCode: val(fd, "originPostalCode"),

    destinationCountry: val(fd, "destinationCountry"),
    destinationRegion: val(fd, "destinationRegion"),
    destinationCity: val(fd, "destinationCity"),
    destinationAddress: val(fd, "destinationAddress"),
    destinationPostalCode: val(fd, "destinationPostalCode"),

    transportMode: val(fd, "transportMode"),
    weight: val(fd, "weight"),
    length: val(fd, "length"),
    width: val(fd, "width"),
    height: val(fd, "height"),

    cargoDescription: val(fd, "cargoDescription"),
    customerNote: val(fd, "customerNote"),
  };

  const kg = Number(values.weight);

  const length = values.length
    ? Number(values.length)
    : null;

  const width = values.width
    ? Number(values.width)
    : null;

  const height = values.height
    ? Number(values.height)
    : null;

  if (
    !values.originCountry ||
    !values.originCity ||
    !values.originAddress ||
    !values.destinationCountry ||
    !values.destinationCity ||
    !values.destinationAddress
  ) {
    return {
      error:
        "Complete all required origin and destination address fields.",
      values,
    };
  }

  if (
    values.originCountry.toLowerCase() ===
    values.destinationCountry.toLowerCase()
  ) {
    return {
      error:
        "International shipping requires two different countries. Use domestic booking for shipments within one country.",
      values,
    };
  }

  if (!(kg > 0 && kg <= 30000)) {
    return {
      error: "Enter a package weight between 0.1 and 30,000 kg.",
      values,
    };
  }

  if (!["AIR", "OCEAN", "LAND"].includes(values.transportMode)) {
    return {
      error: "Choose air freight or ocean freight.",
      values,
    };
  }

  if (!values.cargoDescription) {
    return {
      error: "Describe the contents of your shipment.",
      values,
    };
  }

  if (
    [length, width, height].some(
      (dimension) =>
        dimension !== null &&
        (!Number.isFinite(dimension) || dimension <= 0)
    )
  ) {
    return {
      error: "Package dimensions must be positive numbers.",
      values,
    };
  }

  const user = await getUser();

  if (!user) {
    redirect("/login?next=/book");
  }

  const reference =
    "ETH-INT-" +
    randomBytes(4).toString("hex").toUpperCase();

  await db.internationalQuoteRequest.create({
    data: {
      reference,
      userId: user.id,

      originCountry: values.originCountry,
      originCity: values.originCity,
      originAddress: [
        values.originAddress,
        values.originRegion,
        values.originPostalCode,
      ]
        .filter(Boolean)
        .join(", "),

      destinationCountry: values.destinationCountry,
      destinationCity: values.destinationCity,
      destinationAddress: [
        values.destinationAddress,
        values.destinationRegion,
        values.destinationPostalCode,
      ]
        .filter(Boolean)
        .join(", "),

      transportMode: values.transportMode as "AIR" | "OCEAN" | "LAND",
      weightKg: kg,
      lengthCm: length,
      widthCm: width,
      heightCm: height,

      cargoDescription: values.cargoDescription,
      customerNote: values.customerNote || null,
    },
  });

  revalidatePath("/staff");
  revalidatePath("/dashboard");

  return {
    ok: `Your international quote request has been submitted. Reference: ${reference}`,
  };
        }
          
