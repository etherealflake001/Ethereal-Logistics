import AuthForm from "@/components/AuthForm";

type Params = { next?: string; error?: string; why?: string; reset?: string };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Params> }) {
  return <AuthForm mode="login" {...await searchParams} />;
}
