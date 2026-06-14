import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Nav from "@/components/nav";
import type { ArticleWithLikes } from "@/types/blog";
import { formatReadingTime } from "@/lib/blog/reading-time";
import LikeButton from "@/components/blog/LikeButton";
import BlogCTA from "@/components/blog/BlogCTA";
import BlogMarkdown from "@/components/blog/BlogMarkdown";

export default function ArticlePageContent({
  article,
  structuredData,
}: {
  article: ArticleWithLikes;
  structuredData: object;
}) {
  const publishDate = new Date(article.publish_date).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Nav />
      <main className="min-h-screen bg-bg">
        <article>
          <section className="mesh-green relative overflow-hidden">
            <div className="mx-auto max-w-4xl px-6 pb-8 pt-28 sm:pb-10 sm:pt-32">
              <Link
                href="/articles"
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-bg/90 px-4 py-2 text-sm font-semibold text-text shadow-sm transition-colors hover:border-primary/35 hover:bg-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to The Playbook
              </Link>

              <header>
                <p className="font-hand text-2xl font-bold text-primary sm:text-3xl">
                  The Playbook
                </p>
                <h1 className="mt-3 break-words font-display text-[clamp(2.15rem,6vw,4.75rem)] font-extrabold leading-[1.06] text-text">
                  {article.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-text-muted sm:text-xl">
                  {article.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-text-muted">
                  <span>{publishDate}</span>
                  {article.reading_time_minutes ? (
                    <>
                      <span aria-hidden="true">|</span>
                      <span>{formatReadingTime(article.reading_time_minutes)}</span>
                    </>
                  ) : null}
                  <span aria-hidden="true">|</span>
                  <LikeButton articleId={article.id} initialLikes={article.likes} />
                </div>
              </header>

              {article.featured_image_url ? (
                <div className="relative mt-10 aspect-[1200/630] overflow-hidden rounded-[8px] border border-border shadow-sm">
                  <Image
                    src={article.featured_image_url}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-bg to-transparent" />
          </section>

          <div className="mx-auto max-w-4xl px-6 pb-12 pt-4 sm:pb-16 sm:pt-5">
            <BlogMarkdown content={article.content} />
          </div>

          <section className="mesh-green relative overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-bg to-transparent" />
            <div className="relative mx-auto max-w-4xl px-6 pb-12 pt-8 sm:pb-16 sm:pt-10">
              <div className="mb-10 text-center">
                <p className="mb-5 font-display text-2xl font-bold text-text">
                  Enjoyed this one?
                </p>
                <LikeButton
                  articleId={article.id}
                  initialLikes={article.likes}
                  label={article.likes === 1 ? "like" : "likes"}
                />
              </div>

              <BlogCTA ctaText={article.cta_text} />
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
