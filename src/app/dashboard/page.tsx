import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostList } from "@/components/dashboard/post-list";
import type { Post } from "@/types/database";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .eq("author_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts", error);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Bai viet cua toi</h1>
        <Link
          href="/dashboard/new"
          className="rounded-md bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700"
        >
          + Viet bai moi
        </Link>
      </div>

      {posts && posts.length > 0 ? (
        <PostList posts={posts as Post[]} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="text-slate-600">Ban chua co bai viet nao.</p>
          <Link href="/dashboard/new" className="mt-3 inline-block text-slate-900 underline">
            Viet bai dau tien
          </Link>
        </div>
      )}
    </main>
  );
}
