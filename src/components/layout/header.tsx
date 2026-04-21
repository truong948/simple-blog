import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Simple Blog
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-slate-600 transition hover:text-slate-900">
            Trang chu
          </Link>

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Dashboard
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Dang xuat
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Dang nhap
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-slate-900 px-3 py-2 text-white transition hover:bg-slate-700"
              >
                Dang ky
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
