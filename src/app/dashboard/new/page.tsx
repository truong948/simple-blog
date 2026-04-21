import { PostForm } from "@/components/dashboard/post-form";

export default function NewPostPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Viet bai moi</h1>
      <PostForm />
    </main>
  );
}
