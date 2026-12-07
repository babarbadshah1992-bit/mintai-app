
import { NextResponse } from "next/server";
import { getSupabase } from "@/app/lib/supabase";

// Extract the first image URL from blog HTML content
function getFirstImage(content: string | null): string | null {
  if (!content) return null;

  const match = content.match(
    /<img[^>]+src\s*=\s*["']([^"']+)["']/i
  );

  return match?.[1] || null;
}

export async function GET() {
  // First fetch blog details and featured images
  const { data, error } = await getSupabase ()
    .from("blogs")
    .select("id, title, slug, excerpt, tags, featured_image")
    .order("id", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  // Find blogs that do not have a featured image
  const missingImageIds = data
    .filter((blog:any) => !blog.featured_image)
    .map((blog:any) => blog.id);

  let contentMap: Record<number, string | null> = {};

  // Fetch article content only for blogs missing featured images
  if (missingImageIds.length > 0) {
    const { data: contentData, error: contentError } = await getSupabase ()
      .from("blogs")
      .select("id, content")
      .in("id", missingImageIds);

    if (contentError) {
      return NextResponse.json(
        { success: false, message: contentError.message },
        { status: 500 }
      );
    }

    contentMap = Object.fromEntries(
      (contentData || []).map((blog:any) => [blog.id, blog.content])
    );
  }

  // Use featured_image first, otherwise use the first image in content
  const blogs = data.map((blog:any) => ({
    ...blog,
    image:
      blog.featured_image ||
      getFirstImage(contentMap[blog.id] || null),
  }));

  return NextResponse.json({
    success: true,
    total: blogs.length,
    blogs,
  });
}
