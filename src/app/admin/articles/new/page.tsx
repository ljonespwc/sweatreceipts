import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import ArticleForm from "@/components/admin/ArticleForm";
import { isAdmin } from "@/lib/auth/admin-check";

export const metadata: Metadata = {
  title: "New Article | SweatReceipts",
};

export default async function NewArticlePage() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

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
          New article
        </h1>
        <div className="mt-8 rounded-[8px] border border-border bg-surface p-6">
          <ArticleForm mode="create" />
        </div>
      </div>
    </main>
  );
}
