"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface DeletePostButtonProps {
  postId: string;
  postTitle: string;
}

export function DeletePostButton({ postId, postTitle }: DeletePostButtonProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(`Ban co chac muon xoa bai viet \"${postTitle}\"?`);
    if (!confirmed) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("posts").delete().eq("id", postId);
      if (error) {
        throw error;
      }
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Khong the xoa bai viet");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="text-red-700 hover:text-red-900 disabled:opacity-50"
    >
      {loading ? "Dang xoa..." : "Xoa"}
    </button>
  );
}
