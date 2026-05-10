import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArticleCard from "@/components/blog/ArticleCard";
import BlogCTA from "@/components/blog/BlogCTA";
import type { ArticleWithLikes } from "@/types/blog";

export default function ArticlesPageContent({
  articles,
  structuredData,
}: {
  articles: ArticleWithLikes[];
  structuredData: object;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-bg">
        <section className="mesh-warm relative overflow-hidden px-6 pb-6 pt-8 sm:pb-8">
          <div className="relative mx-auto max-w-5xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/90 px-4 py-2 text-sm font-semibold text-text shadow-sm transition-colors hover:border-primary/35 hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to SweatReceipts home
            </Link>

            <div className="mx-auto mt-12 max-w-4xl text-center sm:mt-14">
              <p className="font-hand text-2xl font-bold text-primary sm:text-3xl">
                Must Reads for Coaches
              </p>
              <h1 className="mx-auto mt-3 max-w-4xl break-words font-display text-[clamp(2.15rem,6vw,4.75rem)] font-extrabold leading-[1.06] text-text">
                Practical proof-building for fitness coaches.
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
                Guides on testimonials, transformation stories, social proof,
                and turning client wins into marketing assets worth sharing.
              </p>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-bg to-transparent" />
        </section>

        <section className="px-6 pb-12 pt-4 sm:pb-16 sm:pt-6">
          <div className="mx-auto max-w-6xl">
            {articles.length === 0 ? (
              <div className="rounded-[8px] border border-border bg-surface px-6 py-16 text-center">
                <h2 className="font-display text-2xl font-bold text-text">
                  No must reads published yet.
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-text-muted">
                  The article catalog is ready. Published posts will appear
                  here as soon as they are created in the admin.
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-6">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="w-full md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]"
                  >
                    <ArticleCard article={article} />
                  </div>
                ))}
              </div>
            )}

            <div className="mx-auto mt-10 max-w-3xl">
              <BlogCTA compact />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
