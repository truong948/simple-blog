# Lab 4 - Simple Blog (Next.js + Supabase)

Project nay duoc trien khai theo bai thuc hanh 4:
- Supabase Authentication (Email/Password + GitHub OAuth)
- Row Level Security (RLS)
- CRUD bai viet
- Binh luan bai viet

## 1. Cai dat

```bash
npm install
```

## 2. Cau hinh bien moi truong

File mau da co san:
- `.env.example`
- `.env.local`

Cap nhat 2 gia tri sau trong `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Tao schema trong Supabase

1. Mo Supabase Dashboard.
2. Vao SQL Editor.
3. Chay noi dung file `supabase/schema.sql`.

File SQL da bao gom:
- Bang `profiles`, `posts`, `comments`
- Trigger tao profile khi user dang ky
- Trigger tao slug
- Trigger cap nhat `updated_at`
- Tat ca RLS policies can thiet

## 4. Cau hinh GitHub OAuth (tuy chon nhung co trong lab)

1. Supabase Dashboard -> Authentication -> Providers -> GitHub -> Enable.
2. Tao OAuth App tren GitHub:
	- Homepage URL: `http://localhost:3000`
	- Callback URL: `https://<project-id>.supabase.co/auth/v1/callback`
3. Copy Client ID va Client Secret vao Supabase.

## 5. Chay project

```bash
npm run dev
```

Mo `http://localhost:3000`.

## 6. Cac route chinh

- `/` Danh sach bai viet published
- `/posts/[slug]` Chi tiet bai viet + binh luan
- `/register` Dang ky
- `/login` Dang nhap
- `/dashboard` Quan ly bai viet cua user
- `/dashboard/new` Tao bai viet
- `/dashboard/edit/[id]` Chinh sua bai viet

## 7. Kiem tra nhanh theo checklist lab

1. Dang ky tai khoan moi.
2. Dang nhap email/password.
3. Thu dang nhap GitHub OAuth.
4. Tao bai viet draft va published.
5. Kiem tra trang chu chi hien published.
6. Sua, xoa bai viet trong dashboard.
7. Dang nhap user khac va thu sua bai viet khong phai cua minh (RLS se chan).
