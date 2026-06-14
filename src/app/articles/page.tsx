import type { Metadata } from "next";
import ArticlesPageContent from "@/components/blog/ArticlesPageContent";
import { createClient } from "@/lib/supabase/server";
import type { ArticleWithLikes } from "@/types/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sweatreceipts.com";

export const metadata: Metadata = {
  title: "The Playbook | SweatReceipts",
  description:
    "Practical guides on testimonials, transformation stories, social proof, and turning client wins into marketing assets.",
  openGraph: {
    title: "The Playbook | SweatReceipts",
    description:
      "Practical guides for fitness coaches turning client wins into marketing proof.",
    url: `${siteUrl}/articles`,
    type: "website",
    siteName: "SweatReceipts",
    images: [
      {
        url: `${siteUrl}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "The SweatReceipts Playbook",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Playbook | SweatReceipts",
    description:
      "Practical guides for fitness coaches turning client wins into marketing proof.",
    images: [`${siteUrl}/images/og-image.png`],
  },
  alternates: {
    canonical: `${siteUrl}/articles`,
  },
};

async function getArticles(): Promise<ArticleWithLikes[]> {
  const supabase = await createClient();

  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .order("publish_date", { ascending: false });

  if (error || !articles) {
    console.error("[articles] fetch failed:", error);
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

export default async function ArticlesPage() {
  const articles = await getArticles();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "The SweatReceipts Playbook",
    description:
      "Practical guides on testimonials, transformation stories, social proof, and marketing assets for fitness coaches.",
    url: `${siteUrl}/articles`,
    isPartOf: {
      "@type": "WebSite",
      name: "SweatReceipts",
      url: siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          url: `${siteUrl}/articles/${article.slug}`,
          datePublished: article.publish_date,
          dateModified: article.updated_at,
          image: article.featured_image_url || `${siteUrl}/images/og-image.png`,
          author: {
            "@type": "Organization",
            name: "SweatReceipts",
          },
        },
      })),
    },
  };

  return (
    <ArticlesPageContent articles={articles} structuredData={structuredData} />
  );
}
