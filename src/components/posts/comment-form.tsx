"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface CommentFormProps {
  postId: string;
}

export function CommentForm({ postId }: CommentFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Ban can dang nhap de binh luan");
        return;
      }

      const { error: insertError } = await supabase.from("comments").insert({
        post_id: postId,
        author_id: user.id,
        content,
      });

      if (insertError) {
        throw insertError;
      }

      setContent("");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Co loi xay ra";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      {error ? <p className="rounded-md bg-red-50 p-2 text-sm text-red-700">{error}</p> : null}

      <textarea
        required
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2"
        placeholder="Viet binh luan cua ban..."
      />

      <button
        type="submit"
        disabled={loading || !content.trim()}
        className="rounded-md bg-slate-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Dang gui..." : "Gui binh luan"}
      </button>
    </form>
  );
}
