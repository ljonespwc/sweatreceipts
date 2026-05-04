import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import ArticleForm from "@/components/admin/ArticleForm";
import { isAdmin } from "@/lib/auth/admin-check";
import { createClient } from "@/lib/supabase/server";
import type { ArticleFormData } from "@/types/blog";

export const metadata: Metadata = {
  title: "Edit Article | SweatReceipts",
};

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

async function getArticle(id: string): Promise<ArticleFormData | null> {
  const supabase = await createClient();
  const { data: article, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !article) return null;

  return {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content,
    featured_image_url: article.featured_image_url,
    cta_text: article.cta_text,
    status: article.status,
    publish_date: article.publish_date,
    reading_time_minutes: article.reading_time_minutes,
  };
}

export default async function EditArticlePage({
  params,
}: EditArticlePageProps) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  return (
    <main className="min-h-screen bg-bg px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin/articles"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to articles
        </Link>
        <h1 className="font-display text-4xl font-bold text-text">
          Edit article
        </h1>
        <div className="mt-8 rounded-[8px] border border-border bg-surface p-6">
          <ArticleForm mode="edit" initialData={article} articleId={id} />
        </div>
      </div>
    </main>
  );
}
