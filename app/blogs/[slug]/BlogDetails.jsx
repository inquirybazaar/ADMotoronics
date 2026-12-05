"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
}

export default function BlogDetails({ slug }) {
  const [article, setArticle] = useState(null);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setArticle(null);
    setApiError("");
    setLoading(true);

    async function loadArticle() {
      try {
        const response = await fetch(
          `/api/blogs/${encodeURIComponent(slug)}`,
          { signal: controller.signal, cache: "no-store" }
        );
        const data = await response.json();

        if (response.status === 404) {
          setArticle(null);
          return;
        }
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load this blog");
        }
        if (!data.blog || typeof data.blog !== "object") {
          throw new Error("The published blog response is invalid");
        }

        if (!controller.signal.aborted) {
          const remoteBlog = data.blog;
          setArticle({
            ...remoteBlog,
            excerpt:
              remoteBlog.metaDescription ||
              "Read the latest from AD Motoronics.",
            image: remoteBlog.image || "/bghero.jpg",
            date: formatDate(remoteBlog.publishDate),
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          setApiError(error.message || "Unable to load this blog");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadArticle();
    return () => controller.abort();
  }, [slug]);

  if (!article && loading) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center bg-[#f4f8fc] text-[#102b4c]">
        Loading article...
      </main>
    );
  }

  if (!article) {
    return (
      <main className="mx-auto min-h-[50vh] max-w-3xl px-5 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#102b4c]">
          {apiError ? "Article could not be loaded" : "Article not found"}
        </h1>
        {apiError && <p className="mt-3 text-slate-600">{apiError}</p>}
        <Link href="/blogs" className="mt-6 inline-flex font-bold text-[#0751b5]">
          Browse all articles
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f8fc]">
      <section className="bg-[#041C42] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-blue-100/75">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="px-2">/</span>
            <Link href="/blogs" className="hover:text-white">Blogs</Link>
          </nav>
          <p className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
            Published article
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-5 max-w-3xl text-lg leading-7 text-blue-50/85">
              {article.excerpt}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-blue-100/75">
            {article.date && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} className="text-[#F58220]" />
                {article.date}
              </span>
            )}
            {article.readTime && (
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} className="text-[#F58220]" />
                {article.readTime}
              </span>
            )}
          </div>
        </div>
      </section>

      <article className="mx-auto -mt-8 max-w-5xl px-5 pb-12 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <div className="relative h-104 bg-[#dce8f4] sm:h-96">
            <Image
              src={article.image || "/bghero.jpg"}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
          </div>
          <div className="prose prose-slate max-w-none p-6 sm:p-10">
            <div dangerouslySetInnerHTML={{ __html: article.content || "" }} />
          </div>
        </div>
        <Link
          href="/blogs"
          className="mt-8 inline-flex items-center gap-2 font-bold text-[#012463] hover:text-[#F58220]"
        >
          <ArrowLeft size={18} />
          Back to all articles
        </Link>
      </article>
    </main>
  );
}
