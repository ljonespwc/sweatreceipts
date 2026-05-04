/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ChevronLeft } from "lucide-react";
import type { ArticleWithLikes } from "@/types/blog";
import { formatReadingTime } from "@/lib/blog/reading-time";
import LikeButton from "@/components/blog/LikeButton";
import BlogCTA from "@/components/blog/BlogCTA";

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
      <main className="min-h-screen bg-bg pt-28">
        <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <Link
            href="/articles"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Must Reads
          </Link>

          <header>
            <p className="font-hand text-3xl font-bold text-primary">
              Must Read
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.02] text-text">
              {article.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-text-muted">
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
            <img
              src={article.featured_image_url}
              alt={article.title}
              className="mt-10 w-full rounded-[8px] border border-border"
            />
          ) : null}

          <div
            className="
              prose prose-lg mt-10 max-w-none
              prose-headings:font-display prose-headings:text-text
              prose-p:text-text-muted prose-p:leading-relaxed
              prose-strong:text-text prose-a:text-primary
              prose-blockquote:border-primary prose-blockquote:text-text-muted
              prose-code:rounded prose-code:bg-surface prose-code:px-1.5 prose-code:py-0.5
              [&_h1]:mt-12 [&_h1]:text-4xl
              [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-border [&_h2]:pt-8 [&_h2]:text-3xl
              [&_h3]:mt-8 [&_h3]:text-2xl
              [&_img]:rounded-[8px] [&_img]:border [&_img]:border-border
            "
          >
            <ReactMarkdown>{article.content}</ReactMarkdown>
          </div>

          <div className="my-12 border-t border-border pt-10 text-center">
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
        </article>
      </main>
    </>
  );
}
