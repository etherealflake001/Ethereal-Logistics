const BASE = "https://api.paystack.co";
const headers = () => ({
  Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
  "Content-Type": "application/json",
});

export async function initTransaction(p: {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}) {
  const res = await fetch(`${BASE}/transaction/initialize`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      email: p.email,
      amount: p.amountKobo,
      reference: p.reference,
      callback_url: p.callbackUrl,
      channels: ["card", "bank", "bank_transfer", "ussd"],
      metadata: { ...p.metadata, cancel_action: p.cancelUrl },
    }),
  });
  const json = await res.json();
  if (!json.status) throw new Error(json.message ?? "Paystack could not start the payment.");
  return json.data.authorization_url as string;
}

export async function verifyTransaction(reference: string) {
  const res = await fetch(`${BASE}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: headers(),
    cache: "no-store",
  });
  const json = await res.json();
  return json.status ? (json.data as { status: string; amount: number }) : null;
}
