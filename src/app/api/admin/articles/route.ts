import { getAdminUser } from "@/lib/auth/admin-check";
import { createClient } from "@/lib/supabase/server";
import type { ArticleFormData } from "@/types/blog";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const adminUser = await getAdminUser();
    if (!adminUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const articleData = (await request.json()) as ArticleFormData;
    if (
      !articleData.title ||
      !articleData.slug ||
      !articleData.excerpt ||
      !articleData.content
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: existingArticle } = await supabase
      .from("articles")
      .select("id")
      .eq("slug", articleData.slug)
      .single();

    if (existingArticle) {
      return NextResponse.json(
        { error: "Slug already exists. Please choose a different slug." },
        { status: 400 }
      );
    }

    const { data: article, error } = await supabase
      .from("articles")
      .insert({
        title: articleData.title,
        slug: articleData.slug,
        excerpt: articleData.excerpt,
        content: articleData.content,
        featured_image_url: articleData.featured_image_url,
        cta_text: articleData.cta_text,
        status: articleData.status,
        publish_date: articleData.publish_date,
        reading_time_minutes: articleData.reading_time_minutes,
        author_id: adminUser.id,
      })
      .select()
      .single();

    if (error) {
      console.error("[admin/articles] create failed:", error);
      return NextResponse.json(
        { error: "Failed to create article" },
        { status: 500 }
      );
    }

    await supabase
      .from("article_likes")
      .insert({ article_id: article.id, like_count: 0 });

    return NextResponse.json({ article });
  } catch (error) {
    console.error("[admin/articles] route failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
