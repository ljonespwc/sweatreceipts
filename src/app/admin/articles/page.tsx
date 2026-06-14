import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Edit, ExternalLink, PlusCircle } from "lucide-react";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import { isAdmin } from "@/lib/auth/admin-check";
import { createClient } from "@/lib/supabase/server";
import type { ArticleWithLikes } from "@/types/blog";

export const metadata: Metadata = {
  title: "Manage Articles | SweatReceipts",
};

async function getArticles(): Promise<ArticleWithLikes[]> {
  const supabase = await createClient();

  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !articles) {
    console.error("[admin/articles] fetch failed:", error);
    return [];
  }

  const { data: likes } = await supabase
    .from("article_likes")
    .select("article_id, like_count");

  const likesMap = new Map<string, number>();
  likes?.forEach((like) => likesMap.set(like.article_id, like.like_count));

  return articles.map((article) => ({
    ...article,
    likes: likesMap.get(article.id) || 0,
  }));
}

export default async function AdminArticlesPage() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const articles = await getArticles();

  return (
    <main className="min-h-screen bg-bg px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-hand text-3xl font-bold text-primary">
              The Playbook
            </p>
            <h1 className="font-display text-4xl font-bold text-text">
              Manage articles
            </h1>
            <p className="mt-2 text-text-muted">
              Create, edit, publish, and archive SweatReceipts articles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AdminLogoutButton />
            <Link
              href="/admin/articles/new"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <PlusCircle className="h-4 w-4" />
              New article
            </Link>
          </div>
        </header>

        {articles.length === 0 ? (
          <section className="mt-10 rounded-[8px] border border-border bg-surface px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-bold text-text">
              No articles yet.
            </h2>
            <p className="mt-3 text-text-muted">
              Create your first draft when you are ready.
            </p>
            <Link
              href="/admin/articles/new"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <PlusCircle className="h-4 w-4" />
              Create article
            </Link>
          </section>
        ) : (
          <div className="mt-10 overflow-hidden rounded-[8px] border border-border bg-bg">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-surface text-xs uppercase tracking-wide text-text-muted">
                <tr>
                  <th className="px-5 py-4">Title</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Published</th>
                  <th className="px-5 py-4">Likes</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {articles.map((article) => (
                  <tr key={article.id}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-text">{article.title}</p>
                      <p className="text-sm text-text-muted">
                        /articles/{article.slug}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold capitalize text-primary">
                        {article.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-text-muted">
                      {new Date(article.publish_date).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </td>
                    <td className="px-5 py-4 text-sm text-text-muted">
                      {article.likes}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {article.status === "published" ? (
                          <Link
                            href={`/articles/${article.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-text hover:bg-surface"
                          >
                            <ExternalLink className="h-4 w-4" />
                            View
                          </Link>
                        ) : null}
                        <Link
                          href={`/admin/articles/${article.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-text hover:bg-surface"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
