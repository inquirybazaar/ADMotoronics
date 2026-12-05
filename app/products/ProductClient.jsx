"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/Data";

const Page = () => {
  const allProducts = categories.flatMap((category) => category.products);

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#062B57] px-5 py-20 text-center sm:py-24 lg:py-28">
        <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-[#0752b5]/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[#F58220]/20 blur-3xl" />

        <p className="text-sm font-bold uppercase tracking-[3px] text-[#F58220]">
          Built for performance
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
          Our Products
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
          Explore dependable motor and power transmission solutions engineered
          for industrial performance.
        </p>
        <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#F58220]" />
      </section>

      <section className="bg-[#f6f8fc] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-[1450px]">
          <div className="mb-9 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#F58220]">
                Industrial Solutions
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#062B57] sm:text-4xl">
                Explore our range
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              {allProducts.length} products
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
            {allProducts.map((product, index) => {
              const image = product.image?.[0];

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e4eaf1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(6,43,87,0.12)]"
                >
                  <div className="relative mx-3 mt-3 overflow-hidden rounded-xl bg-[#f1f5fa]">
                    <span className="absolute left-3 top-3 z-10 rounded-md border border-white bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#0752b5]">
                      Product {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative h-[230px] sm:h-[250px]">
                      <Image
                        src={image?.src || "/placeholder.png"}
                        alt={image?.alt || product.name}
                        title={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F58220] transition-all duration-500 group-hover:w-full" />
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-[#062B57] transition-colors group-hover:text-[#0752b5]">
                        {product.name}
                      </h3>
                      {product.price && (
                        <p className="mt-2 text-sm font-semibold text-slate-500">
                          {product.price}
                        </p>
                      )}
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#012463] transition-all duration-300 group-hover:bg-[#012463] group-hover:text-white">
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Page;
