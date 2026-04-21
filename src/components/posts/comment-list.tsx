import type { Comment } from "@/types/database";

interface CommentListProps {
  comments: Comment[];
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="py-8 text-center text-slate-500">Chua co binh luan nao.</p>;
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <div key={comment.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
            <span className="font-medium text-slate-700">
              {comment.profiles?.display_name || "An danh"}
            </span>
            <span>•</span>
            <span>{new Date(comment.created_at).toLocaleDateString("vi-VN")}</span>
          </div>
          <p className="text-slate-700">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
