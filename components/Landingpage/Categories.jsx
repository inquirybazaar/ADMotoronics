"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { categories } from "@/Data";

export default function ProductCards() {
  return (
    <section className="relative overflow-hidden bg-[#f7faff] py-6 md:py-12">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#012463]/5 to-transparent" />
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#012463]/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-6">
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[1.5px] text-[#012463]">
              <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />
              Product Categories
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b4c] md:text-5xl">
              Explore Our
              <span className="text-[#012463]"> Motor Range</span>
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F58220] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e66e0d]"
          >
            Explore All Products
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category, index) => {
            const firstProduct = category.products?.[0];
            const productImage =
              firstProduct?.image?.[0]?.src || "/ad-moters.webp";

            return (
              <motion.article
                key={category.id}
                data-home-card
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group grid min-h-[280px] overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_10px_35px_rgba(16,43,76,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#012463]/25 hover:shadow-[0_18px_45px_rgba(16,43,76,0.14)] sm:grid-cols-[42%_58%]"
              >
                <Link
                  href={`/categories/${category.id}`}
                  aria-label={`View ${category.name}`}
                  className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#eaf2ff] to-[#dbe9ff]"
                >
                  <div className="absolute -left-12 -bottom-12 h-36 w-36 rounded-full bg-[#012463]/10" />
                  <div className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#012463] shadow-sm">
                    {category.products?.length || 0}{" "}
                    {category.products?.length === 1 ? "Product" : "Products"}
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-[290px] w-[85%]"
                  >
                    <Image
                      src={productImage}
                      alt={firstProduct?.name || category.name}
                      fill
                      sizes="(max-width: 640px) 90vw, 300px"
                      className="object-contain p-0"
                    />
                  </motion.div>
                </Link>

                <div className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#012463]/10 text-[#012463]">
                      <Package size={21} />
                    </div>
                    <h3 className="text-xl font-extrabold leading-tight text-[#102b4c] md:text-[22px]">
                      {category.name}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                      {category.metaDescription ||
                        `Explore reliable ${category.name} motor solutions engineered for industrial performance.`}
                    </p>
                  </div>

                  <Link
                    href={`/categories/${category.id}`}
                    className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5"
                  >
                    <span className="text-sm font-bold uppercase tracking-[1px] text-[#012463]">
                      View Category
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F58220] text-white shadow-md transition group-hover:translate-x-1">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
