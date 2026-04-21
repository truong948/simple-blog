import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
      <section className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Dang ky tai khoan</h1>
        <p className="mt-2 text-sm text-slate-600">Tao tai khoan de bat dau viet blog.</p>
        <RegisterForm />
      </section>
    </main>
  );
}
