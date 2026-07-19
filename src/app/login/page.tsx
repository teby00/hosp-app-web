import { LoginForm } from "@/components/forms/login-form";

export default async function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-default-50 px-4 py-10">
      <LoginForm />
    </main>
  );
}
