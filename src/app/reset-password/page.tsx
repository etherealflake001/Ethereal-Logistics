import { redirect } from "next/navigation";
import PasswordForm from "@/components/PasswordForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  if (!token) redirect("/forgot-password");
  return <PasswordForm token={token} />;
}
