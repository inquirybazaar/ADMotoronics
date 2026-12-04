
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function RelatedProducts({ product, allProducts }) {

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  if (!relatedProducts.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#f6f8fc]  py-6 lg:py-8">

      <div className="mx-auto w-full max-w-[1450px] px-5 sm:px-8 lg:px-12">

        {/* ================= HEADING ================= */}

        <div className="mb-10 lg:mb-12 text-center">

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#F58220]">
              Explore More
            </span>

            <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />

          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-[#062B57]">
            Related Products
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-500">
            Discover more industrial motor and power transmission solutions
            designed for reliable performance and efficiency.
          </p>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#0752b5]" />

        </div>


        {/* ================= PRODUCT GRID ================= */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

          {relatedProducts.map((item, index) => {

            const image = item.image?.[0];

            return (

              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e4eaf1] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(6,43,87,0.12)]"
              >

                {/* Image Area */}
                <div className="relative mx-3 mt-3 overflow-hidden rounded-xl bg-[#f1f5fa]">

                  {/* Product Number */}
                  <div className="absolute left-3 top-3 z-10 rounded-md border border-white bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#0752b5]">
                    Product {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute right-0 top-0 h-16 w-16 rounded-bl-full bg-[#e4eefb] transition-colors duration-300 group-hover:bg-orange-100" />

                  {/* Product Image */}
                  <div className="relative flex h-[220px] items-center justify-center p-5 sm:h-[235px]">

                    {image?.src && (
                      <Image
                        src={image.src}
                        alt={image.alt || item.name}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                        className="object-contain p-5 transition-transform duration-700 group-hover:scale-110"
                      />
                    )}

                  </div>

                  {/* Bottom Accent */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F58220] transition-all duration-500 group-hover:w-full" />

                </div>


                {/* Product Details */}
                <div className="flex flex-1 flex-col p-5">

                  <span className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#F58220]">
                    Industrial Solutions
                  </span>

                  <h3 className=" text-lg sm:text-xl font-bold leading-snug text-[#062B57] transition-colors duration-300 group-hover:text-[#0752b5]">
                    {item.name}
                  </h3>

                  <div className="my-4 h-px w-full bg-slate-100" />

                  {/* Button */}
                  <Link
                    href={`/products/${item.id}`}
                    className="mt-auto flex items-center justify-between gap-3"
                  >

                    <span className="text-sm font-bold text-[#0752b5] transition-colors group-hover:text-[#F58220]">
                      View Product
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#012463] transition-all duration-300 group-hover:bg-[#012463] group-hover:text-white">
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>

                  </Link>

                </div>

              </motion.div>

            );

          })}

        </div>


        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-10 flex justify-center">

          <Link
            href="/products"
            className="group inline-flex items-center gap-3 rounded-lg bg-[#012463] px-7 py-3.5 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F58220] hover:shadow-lg"
          >
            Explore All Products

            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>

    </section>
  );
}
