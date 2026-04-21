import Link from "next/link";
import type { Post } from "@/types/database";
import { DeletePostButton } from "./delete-post-button";

interface PostListProps {
  posts: Post[];
}

export function PostList({ posts }: PostListProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <article key={post.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h2 className="truncate text-xl font-semibold text-slate-900">{post.title}</h2>
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    post.status === "published"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {post.status === "published" ? "Da xuat ban" : "Ban nhap"}
                </span>
              </div>

              {post.excerpt ? <p className="mb-2 text-sm text-slate-600">{post.excerpt}</p> : null}
              <p className="text-xs text-slate-500">
                Tao ngay: {new Date(post.created_at).toLocaleDateString("vi-VN")}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Link className="text-slate-600 hover:text-slate-900" href={`/posts/${post.slug}`}>
                Xem
              </Link>
              <Link className="text-blue-700 hover:text-blue-900" href={`/dashboard/edit/${post.id}`}>
                Sua
              </Link>
              <DeletePostButton postId={post.id} postTitle={post.title} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
