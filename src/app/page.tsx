import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/types/database";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*, profiles(display_name, avatar_url)")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts", error);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900">Bai viet moi nhat</h1>

      {posts && posts.length > 0 ? (
        <div className="space-y-5">
          {(posts as Post[]).map((post) => (
            <article key={post.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Link href={`/posts/${post.slug}`}>
                <h2 className="text-2xl font-semibold text-slate-900 transition hover:text-blue-700">
                  {post.title}
                </h2>
              </Link>

              {post.excerpt ? <p className="mt-2 text-slate-600">{post.excerpt}</p> : null}

              <p className="mt-3 text-sm text-slate-500">
                Boi {post.profiles?.display_name || "An danh"}
                {post.published_at
                  ? ` • ${new Date(post.published_at).toLocaleDateString("vi-VN")}`
                  : ""}
              </p>

              <Link href={`/posts/${post.slug}`} className="mt-4 inline-block text-sm text-blue-700">
                Doc tiep
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          Chua co bai viet nao duoc xuat ban.
        </div>
      )}
    </main>
  );
}
