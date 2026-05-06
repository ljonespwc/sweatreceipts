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
        <section className="mesh-warm relative overflow-hidden px-6 pb-6 pt-20 sm:pb-8 sm:pt-24">
          <div className="relative mx-auto max-w-5xl">
            <p className="font-hand text-3xl font-bold text-primary">
              Must Reads
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.02] text-text">
              Practical proof-building for fitness coaches.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">
              Guides on testimonials, transformation stories, social proof, and
              turning client wins into marketing assets worth sharing.
            </p>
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
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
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
