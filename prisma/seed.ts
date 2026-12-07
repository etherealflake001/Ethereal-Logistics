import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const email = "staff@ethereal.test";
  const password = process.env.SEED_STAFF_PASSWORD ?? "ChangeMe123!";
  await db.user.upsert({
    where: { email },
    update: {},
    create: { name: "Ethereal Admin", email, passwordHash: await hash(password, 10), role: "STAFF" },
  });
  console.log(`Staff account ready: ${email}`);
}

main().finally(() => db.$disconnect());
