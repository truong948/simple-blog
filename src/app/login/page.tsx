import { LoginForm } from "@/components/auth/login-form";

interface LoginPageProps {
  searchParams: Promise<{ message?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
      <section className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Dang nhap</h1>
        <p className="mt-2 text-sm text-slate-600">Dang nhap de quan ly bai viet cua ban.</p>

        {params.message ? (
          <p className="mt-4 rounded-md bg-emerald-50 p-2 text-sm text-emerald-700">{params.message}</p>
        ) : null}

        <LoginForm />
      </section>
    </main>
  );
}
