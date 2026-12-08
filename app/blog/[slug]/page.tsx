import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getSupabase } from "@/app/lib/supabase";
import { Suspense } from "react";


type Props = {
  params: Promise<{ slug: string }>;
};

export default function BlogDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

async function BlogDetailContent({ params }: Props) {
  await connection();
  const { slug } = await params;

  const { data: blog, error } = await getSupabase()
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !blog) {
    notFound();
  }

  const image =
    blog.featured_image ||
    blog.image ||
    null;

  const date = blog.created_at
    ? new Date(blog.created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <main style={{
      maxWidth: "900px",
      margin: "0 auto",
      padding: "40px 20px",
      color: "#173b30",
    }}>
      <a href="/#learn" style={{ color: "#16834b" }}>
        ← Back to MintAI
      </a>

      <article>
        <h1 style={{
          fontSize: "clamp(30px, 5vw, 46px)",
          lineHeight: 1.2,
          margin: "28px 0 16px",
        }}>
          {blog.title}
        </h1>

        <p style={{ color: "#718078" }}>
          {date}
        </p>

        {blog.excerpt && (
          <p style={{
            fontSize: "18px",
            lineHeight: 1.8,
            color: "#53675e",
            margin: "20px 0",
          }}>
            {blog.excerpt}
          </p>
        )}

        {image && (
          <img
            src={image}
            alt={blog.title}
            style={{
              width: "100%",
              maxHeight: "480px",
              objectFit: "cover",
              borderRadius: "16px",
              margin: "24px 0",
            }}
          />
        )}

        <div
          className="blog-article-content"
          dangerouslySetInnerHTML={{
            __html: blog.content || "<p>Article content unavailable.</p>",
          }}
        />
      </article>
    </main>
  );
}
