
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/Data";

const products = categories
  .flatMap((category) => category.products || [])
  .slice(0, 8);

export default function ProductSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f8fb] py-6 md:py-12">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 h-[350px] w-[350px] rounded-full bg-blue-100/40 blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-orange-100/30 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">

        {/* ================= SECTION HEADING ================= */}

        <div className="mb-10 lg:mb-9">

          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-[4px] w-10 rounded-full bg-[#f58220]" />

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#ed8218]">
              Our Product Range
            </span>

            <span className="h-[4px] w-10 rounded-full bg-[#f58220]" />
          </div>

          <h2 className="mx-auto max-w-4xl text-center text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-[#102b4c]">
            High-Quality Electric Motors

            <span className="block text-[#012463]">
              For Every Industrial Application
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] sm:text-[16px] leading-7 text-[#647184]">
            Explore our range of reliable electric motors and power
            transmission solutions, engineered for performance, durability,
            and demanding industrial applications.
          </p>

        </div>


        {/* ================= PRODUCT GRID ================= */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">

          {products.map((product, index) => {

            const image = product.image?.[0];

            return (
              <motion.a
              href={
                      `/products/${product.id}`
                        
                    }
                key={product?.name || index}
                data-home-card
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.08,
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5eaf0] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#d1ddeb] hover:shadow-[0_20px_45px_rgba(16,43,76,0.12)]"
              >

                {/* Product Image Area */}
                <div className="relative mx-3 mt-3 overflow-hidden rounded-xl bg-[#f3f6fa]">

                  {/* Catalogue Number */}
                  <div className="absolute left-3 top-3 z-10 rounded-md border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#0752b5] backdrop-blur-sm">
                    Product {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute right-0 top-0 h-16 w-16 rounded-bl-[50px] bg-[#e8f1fc] transition-all duration-500 group-hover:bg-[#fff0e1]" />

                  {/* Product Image */}
                  <div className="relative flex h-[230px] sm:h-[245px] items-center justify-center p-5">

                    {image?.src ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={500}
                        height={500}
                        sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 25vw"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="text-sm font-medium text-gray-400">
                        Product Image
                      </div>
                    )}

                  </div>

                  {/* Bottom Accent */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#f58220] transition-all duration-500 group-hover:w-full" />

                </div>


                {/* Product Details */}
                <div className="flex flex-1 flex-col px-5 pb-5 pt-5">

                  {/* Small Label */}
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f58220]" />

                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#8794a5]">
                      Industrial Motor Solutions
                    </span>
                  </div>

                  {/* Product Name */}
                  <h3 className=" text-[19px] font-bold leading-[1.35] text-[#142b49] transition-colors duration-300 group-hover:text-[#012463]">
                    {product.name}
                  </h3>

                  {/* Divider */}
                  <div className="my-4 h-px w-full bg-[#e9edf2]" />

                  {/* CTA */}
                  <Link
                    href={
                      `/products/${product.id}`
                        
                    }
                    className="mt-auto flex items-center justify-between gap-3 text-[#012463]"
                  >

                    <span className="text-[14px] font-bold">
                      Explore Product
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] transition-all duration-300 group-hover:bg-[#012463] group-hover:text-white">
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>

                  </Link>

                </div>

              </motion.a>
            );
          })}

        </div>


        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-10 flex justify-center">

          <Link
            href="/products"
            className="group inline-flex items-center gap-4 rounded-xl bg-[#012463] px-7 py-4 text-white font-bold transition-all duration-300 hover:bg-[#f58220] hover:-translate-y-1 hover:shadow-lg"
          >
            View All Products

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>
    </section>
  );
}
