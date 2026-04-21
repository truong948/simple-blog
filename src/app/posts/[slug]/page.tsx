import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CommentForm } from "@/components/posts/comment-form";
import { CommentList } from "@/components/posts/comment-list";
import type { Comment, Post } from "@/types/database";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  return {
    title: post?.title ?? "Bai viet",
    description: post?.excerpt ?? "",
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post, error } = await supabase
    .from("posts")
    .select("*, profiles(display_name, avatar_url)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !post) {
    notFound();
  }

  const { data: comments } = await supabase
    .from("comments")
    .select("*, profiles(display_name, avatar_url)")
    .eq("post_id", post.id)
    .order("created_at", { ascending: true });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const typedPost = post as Post;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <article>
        <header className="mb-6">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">{typedPost.title}</h1>
          <p className="text-sm text-slate-500">
            Boi {typedPost.profiles?.display_name || "An danh"}
            {typedPost.published_at
              ? ` • ${new Date(typedPost.published_at).toLocaleDateString("vi-VN")}`
              : ""}
          </p>
        </header>

        <div className="space-y-3 text-slate-700">
          {(typedPost.content ?? "").split("\n").map((paragraph, index) => (
            <p key={`${typedPost.id}-${index}`}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="mt-10 border-t border-slate-200 pt-8">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Binh luan ({comments?.length ?? 0})
        </h2>

        {user ? (
          <div className="mb-6">
            <CommentForm postId={typedPost.id} />
          </div>
        ) : (
          <p className="mb-6 text-sm text-slate-500">
            <Link href="/login" className="underline">
              Dang nhap
            </Link>{" "}
            de binh luan.
          </p>
        )}

        <CommentList comments={(comments as Comment[]) || []} />
      </section>
    </main>
  );
}
