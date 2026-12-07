
export async function setStatus(fd: FormData) {
  const user = await getUser();

  if (!user || user.role === "CUSTOMER") return;

  const id = val(fd, "id");
  const status = val(fd, "status");

  const targetIndex = STEPS.indexOf(status as (typeof STEPS)[number]);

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

  if (currentIndex === -1 || shipment.status === "DELIVERED") return;

  if (targetIndex <= currentIndex) return;

  if (user.role === "RIDER") {
    if (shipment.riderId !== user.id) return;
    if (targetIndex !== currentIndex + 1) return;
  }

  const result = await db.shipment.updateMany({
    where: {
      id,
      status: shipment.status,
      ...(user.role === "RIDER" ? { riderId: user.id } : {}),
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
