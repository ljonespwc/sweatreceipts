import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: articleId } = await params;
    const supabase = await createClient();

    const { data: article, error: articleError } = await supabase
      .from("articles")
      .select("id")
      .eq("id", articleId)
      .eq("status", "published")
      .single();

    if (articleError || !article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    const { data: existingLikes, error: fetchError } = await supabase
      .from("article_likes")
      .select("like_count")
      .eq("article_id", articleId)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      return NextResponse.json(
        { error: "Failed to fetch likes" },
        { status: 500 }
      );
    }

    const nextLikeCount = existingLikes ? existingLikes.like_count + 1 : 1;

    if (existingLikes) {
      const { error } = await supabase
        .from("article_likes")
        .update({ like_count: nextLikeCount })
        .eq("article_id", articleId);

      if (error) {
        return NextResponse.json(
          { error: "Failed to update likes" },
          { status: 500 }
        );
      }
    } else {
      const { error } = await supabase
        .from("article_likes")
        .insert({ article_id: articleId, like_count: nextLikeCount });

      if (error) {
        return NextResponse.json(
          { error: "Failed to create like record" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ likes: nextLikeCount });
  } catch (error) {
    console.error("[article-like] failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
