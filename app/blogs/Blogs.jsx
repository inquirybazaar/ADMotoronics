"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Search,
  Settings2,
} from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);
  const [remoteArticles, setRemoteArticles] = useState([]);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRemoteArticles() {
      try {
        const firstResponse = await fetch("/api/blogs?limit=24&page=1", {
          signal: controller.signal,
          cache: "no-store",
        });
        const firstData = await firstResponse.json();

        if (!firstResponse.ok || !firstData.success) {
          throw new Error(firstData.message || "Failed to load published blogs");
        }
        if (!Array.isArray(firstData.blogs)) {
          throw new Error("The published blogs response is invalid");
        }

        const allBlogs = [...(firstData.blogs || [])];
        const totalPages = firstData.pagination?.totalPages || 1;

        for (let page = 2; page <= totalPages; page += 1) {
          const response = await fetch(`/api/blogs?limit=24&page=${page}`, {
            signal: controller.signal,
            cache: "no-store",
          });
          const data = await response.json();

          if (!response.ok || !data.success) {
            throw new Error(data.message || "Failed to load published blogs");
          }
          if (!Array.isArray(data.blogs)) {
            throw new Error("The published blogs response is invalid");
          }

          allBlogs.push(...(data.blogs || []));
        }

        if (controller.signal.aborted) return;

        setRemoteArticles(
          allBlogs.map((blog) => ({
            ...blog,
            category: "Article",
            date: blog.publishDate
              ? new Date(blog.publishDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "",
            readTime: blog.readTime || "5 min read",
            excerpt: blog.excerpt || blog.metaDescription || "",
            image: blog.image || "/bghero.jpg",
          }))
        );
        setApiError("");
      } catch (error) {
        if (error.name !== "AbortError") {
          setApiError(error.message || "Unable to load published blogs");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRemoteArticles();
    return () => controller.abort();
  }, []);

  const articles = useMemo(() => {
    return [...remoteArticles].sort(
      (a, b) => new Date(b.publishDate || b.date) - new Date(a.publishDate || a.date)
    );
  }, [remoteArticles]);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesSearch =
        !query ||
        `${article.title} ${article.category} ${article.excerpt}`
          .toLowerCase()
          .includes(query);
      return matchesSearch;
    });
  }, [articles, search]);

  return (
    <main className="overflow-hidden bg-[#f4f8fc]">
      <section
        style={{ backgroundImage: "url('/bghero.jpg')" }}
        className="relative isolate overflow-hidden bg-cover bg-center py-16 sm:py-20 lg:py-24"
      >
        <div className="absolute inset-0 bg-[#041C42]/85" />
        <div className="absolute -left-36 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute right-[8%] top-1/2 hidden -translate-y-1/2 text-white/[0.12] lg:block"
        >
          <Settings2 size={260} strokeWidth={0.7} />
        </motion.div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="max-w-3xl"
          >
            <motion.p
              variants={reveal}
              className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[2px] text-[#F58220]"
            >
              <span className="h-[3px] w-10 rounded-full bg-[#F58220]" />
              AD Motoronics Artciles
            </motion.p>
            <motion.h1
              variants={reveal}
              className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
             AD Motoronics{" "}
              <span className="text-[#F58220]">All Blogs</span>
            </motion.h1>
            <motion.p
              variants={reveal}
              className="mt-5 max-w-2xl text-base leading-7 text-blue-50 sm:text-lg"
            >
              Explore practical guides to electric motors, industrial
              applications, energy use, and maintenance.
            </motion.p>
           
          </motion.div>
        </div>
      </section>



      <section id="all-articles" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#ee8718]">
                Knowledge hub
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">
                Latest articles
              </h2>
              <p className="mt-3 text-slate-600">
                Search practical motor insights and industrial guides.
              </p>
            </div>
            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search articles</span>
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisibleCount(9);
                }}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-slate-200 bg-[#f7faff] py-3 pl-11 pr-4 text-sm text-[#102b4c] outline-none transition placeholder:text-slate-400 focus:border-[#0751b5] focus:ring-4 focus:ring-blue-100"
              />
            </label>
          </div>

        

          <p className="mt-5 text-sm text-slate-500" aria-live="polite">
            {loading
              ? "Loading published articles..."
              : `Showing ${Math.min(visibleCount, filteredArticles.length)} of ${filteredArticles.length} articles`}
          </p>

          {apiError && (
            <p
              role="status"
              className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              Published blogs could not be reached: {apiError}.
            </p>
          )}

          {loading ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#f7faff] px-6 py-14 text-center text-slate-600">
              Loading published articles...
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.slice(0, visibleCount).map((article, index) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(16,43,76,0.06)] transition-shadow hover:shadow-[0_18px_40px_rgba(16,43,76,0.12)]"
                >
                  <div className="relative h-92 overflow-hidden bg-[#e8eff7]">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#012463] shadow-sm">
                      {article.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={14} />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold leading-snug text-[#102b4c] transition-colors group-hover:text-[#0751b5]">
                      {article.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-5 text-slate-600">
                      {article.excerpt}
                    </p>
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#012463] transition-colors hover:text-[#F58220]"
                    >
                      Read article
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-[#f7faff] px-6 py-14 text-center">
              <Search size={28} className="mx-auto text-slate-400" />
              <h3 className="mt-4 text-lg font-bold text-[#102b4c]">
                {apiError
                  ? "Published articles are unavailable"
                  : "No matching articles"}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {apiError
                  ? "Please try again later."
                  : "Try another search term or choose a different topic."}
              </p>
            </div>
          )}

          {visibleCount < filteredArticles.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 6)}
                className="rounded-xl border border-[#012463] px-6 py-3 font-bold text-[#012463] transition hover:bg-[#012463] hover:text-white"
              >
                Load more articles
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
