"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Blog = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  tags: string[] | string | null;
  featured_image: string | null;
  image: string | null;
};

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadBlogs() {
      try {
        const response = await fetch("/api/blogs");
        const result = await response.json();

        if (result.success && Array.isArray(result.blogs)) {
          setBlogs(result.blogs);
        }
      } catch (error) {
        console.error("Blogs loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.excerpt || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "70px 24px"
    }}>
      <div style={{ textAlign: "center", marginBottom: "45px" }}>
        <p
  style={{
    color: "#16866f",
    fontWeight: 800,
    letterSpacing: "2.5px",
    fontSize: "13px",
    margin: "0 0 12px",
  }}
>
  EXPLORE · LEARN · GROW
</p>

<h1
  style={{
    fontSize: "clamp(30px, 7vw, 48px)",
    fontWeight: 800,
    lineHeight: 1.15,
    letterSpacing: "-1px",
    color: "#173d32",
    margin: "12px 0 16px",
  }}
>
  Health & Beauty Insights
</h1>

<p
  style={{
    color: "#52645c",
    fontSize: "17px",
    fontWeight: 500,
    lineHeight: 1.75,
    maxWidth: "680px",
    margin: 0,
  }}
>
  Explore expert-backed articles, wellness tips and trusted insights to
  make smarter decisions for your health and beauty.
</p>
      </div>

      <input
        type="search"
        placeholder="Search health and beauty articles..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          maxWidth: "550px",
          margin: "0 auto 40px",
          padding: "15px 18px",
          border: "1px solid #dce5e2",
          borderRadius: "12px",
          fontSize: "15px",
          outlineColor: "#16866f"
        }}
      />

      {loading ? (
        <p style={{ textAlign: "center", padding: "50px" }}>
          Loading articles...
        </p>
      ) : filteredBlogs.length === 0 ? (
        <p style={{ textAlign: "center", padding: "50px" }}>
          No articles found.
        </p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "28px"
        }}>
          {filteredBlogs.map((blog) => (
            <article
            className="blog-card"
              key={blog.id}
              style={{
                border: "1px solid #e6ece9",
                borderRadius: "16px",
                overflow: "hidden",
                background: "#fff"
              }}
            >
              <Link
              className="blog-card-link"
                href={`/blog/${blog.slug}`}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {(blog.featured_image || blog.image) ? (
                  <img
                  className="blog-card-image"
                    src={blog.featured_image || blog.image || ""}
                    alt={blog.title}
                    loading="lazy"
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      objectFit: "cover",
                      display: "block"
                    }}
                  />
                ) : (
                  <div style={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    background: "#edf5f2",
                    display: "grid",
                    placeItems: "center",
                    color: "#16866f"
                  }}>
                    MintAI Journal
                  </div>
                )}

                <div style={{ padding: "20px" }}>
                  <p style={{
                    color: "#16866f",
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase"
                  }}>
                    {Array.isArray(blog.tags)
                      ? blog.tags[0]
                      : "Health & Beauty"}
                  </p>

                  <h2 style={{
                    fontSize: "19px",
                    lineHeight: 1.45,
                    margin: "10px 0",
                    color: "#172b36"
                  }}>
                    {blog.title}
                  </h2>

                  <p style={{
                    color: "#64748b",
                    fontSize: "14px",
                    lineHeight: 1.7
                  }}>
                    {blog.excerpt || "Explore this article on MintAI."}
                  </p>

                  <span style={{
                    display: "inline-block",
                    marginTop: "15px",
                    color: "#16866f",
                    fontWeight: 700,
                    fontSize: "14px"
                  }}>
                    Read Article →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}