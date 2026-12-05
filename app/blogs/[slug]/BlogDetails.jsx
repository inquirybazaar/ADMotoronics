"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/Data";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
} from "lucide-react";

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
  const relatedProducts = categories
    .flatMap((category) => category.products)
    .slice(0, 3);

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

      <div className="mx-auto grid max-w-7xl mt-5 items-start gap-8 px-5 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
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

        <aside className="space-y-6 md:sticky md:top-32">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#F58220]">
                Explore more
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#062B57]">
                Related Products
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {relatedProducts.map((product) => {
                const image = product.image?.[0];

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group flex items-center gap-3 p-4 transition-colors hover:bg-[#f6f8fc]"
                  >
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f1f5fa]">
                      {image?.src && (
                        <Image
                          src={image.src}
                          alt={image.alt || product.name}
                          fill
                          sizes="64px"
                          className="object-contain p-1"
                        />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block line-clamp-2 text-sm font-bold text-[#062B57] transition-colors group-hover:text-[#0752b5]">
                        {product.name}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0752b5]">
                        View product
                        <ArrowUpRight size={13} />
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 bg-[#012463] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#F58220]"
            >
              Explore all products
              <ArrowRight size={16} />
            </Link>
          </section>

          <section className="rounded-2xl bg-[#041C42] p-5 text-white shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#F58220]">
              Expert advice
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Need help choosing a motor?
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Share your application requirements and our team can help you
              find a suitable solution.
            </p>
            <Link
              href="/contact"
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F58220] px-4 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#041C42]"
            >
              Talk to our team
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </section>
        </aside>
      </div>
    </main>
  );
}
