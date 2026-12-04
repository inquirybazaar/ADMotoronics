
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { categories } from "@/Data";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function CategorySection() {
  const [swiper, setSwiper] = useState(null);

  // Get category image, with first product image as fallback
  const getCategoryImage = (category) => {
    return (
      category.image?.[0]?.src ||
      category.image?.src ||
      category.products?.[0]?.image?.[0]?.src ||
      "/placeholder.webp"
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f5f8fd] py-14 sm:py-16 lg:py-20">

      {/* Background Decorations */}
      <div className="absolute -top-32 left-[-100px] h-[350px] w-[350px] rounded-full bg-blue-100/50 blur-[100px] pointer-events-none" />

      <div className="absolute top-20 right-[-100px] h-[350px] w-[350px] rounded-full bg-orange-100/30 blur-[100px] pointer-events-none" />

      {/* ================= HEADING ================= */}

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

        <div className="mb-10 lg:mb-14 text-center">

          {/* Label */}
          <div className="mb-4 flex items-center justify-center gap-5">

            <span className="h-[3px] w-12 rounded-full bg-[#f58220]" />

            <span className="text-sm sm:text-base font-bold uppercase tracking-[4px] text-[#153d70]">
              Product Categories
            </span>

            <span className="h-[3px] w-12 rounded-full bg-[#f58220]" />

          </div>

          {/* Heading */}
          <h2 className="text-[32px] sm:text-[42px] lg:text-[50px] leading-[1.15] font-extrabold tracking-tight text-[#102b4c]">

            Explore Our{" "}

            <span className="text-[#f16b12]">
              Product Range
            </span>

          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-4xl text-[15px] sm:text-[17px] leading-7 text-[#687384]">
            A comprehensive range of electric motors and power transmission
            solutions for diverse industrial needs.
          </p>

        </div>


        {/* ================= CATEGORY SLIDER ================= */}

        <div className="relative">

          {/* Previous Button */}
          <button
            onClick={() => swiper?.slidePrev()}
            aria-label="Previous categories"
            className="absolute -left-3 sm:-left-5 lg:-left-7 top-[40%] z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#dce4ef] bg-white text-[#153d70] shadow-lg transition-all duration-300 hover:bg-[#104b91] hover:text-white hover:scale-105"
          >
            <ChevronLeft size={25} strokeWidth={2.5} />
          </button>

          {/* Next Button */}
          <button
            onClick={() => swiper?.slideNext()}
            aria-label="Next categories"
            className="absolute -right-3 sm:-right-5 lg:-right-7 top-[40%] z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#104b91] text-white shadow-lg transition-all duration-300 hover:bg-[#f58220] hover:scale-105"
          >
            <ChevronRight size={25} strokeWidth={2.5} />
          </button>


          {/* Swiper */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={setSwiper}
            loop={categories.length > 5}
            speed={700}
            spaceBetween={16}
            slidesPerView={1.15}
            pagination={{
              clickable: true,
              el: ".category-pagination",
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.7,
                spaceBetween: 18,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 16,
              },
            }}
            className="category-swiper !pb-4"
          >

            {categories.map((category, index) => {

              const image = getCategoryImage(category);

              return (
                <SwiperSlide key={category.slug || category.name || index} className="h-auto">

                  <Link
                    href={
                      category.slug
                        ? `/products/${category.slug}`
                        : "/products"
                    }
                    className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_12px_30px_rgba(25,55,90,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_40px_rgba(25,55,90,0.15)]"
                  >

                    {/* Image Area */}
                    <div className="relative h-[205px] sm:h-[230px] lg:h-[240px] overflow-hidden rounded-[27px] bg-[#e6effb]">

                      {/* Decorative Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#e5effc] via-[#eaf2fc] to-[#dce9f9]" />

                      {/* Product Image */}
                      <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-6">

                        <Image
                          src={image}
                          alt={category.name || "Industrial product category"}
                          fill
                          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110"
                        />

                      </div>

                      {/* Hover Icon */}
                      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0752a5] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 group-hover:rotate-45">
                        <ArrowUpRight size={19} />
                      </div>

                    </div>


                    {/* Category Details */}
                    <div className="relative flex flex-1 flex-col items-center justify-center px-3 py-5 sm:py-6 text-center">

                      <h3 className="text-[19px] sm:text-[21px] lg:text-[22px] font-extrabold leading-[1.2] text-[#102b4c] transition-colors duration-300 group-hover:text-[#0752b5]">
                        {category.name}
                      </h3>

                      {/* Orange Underline */}
                      <span className="mt-4 h-[5px] w-[105px] rounded-full bg-[#f58220] transition-all duration-500 group-hover:w-[145px]" />

                    </div>

                  </Link>

                </SwiperSlide>
              );
            })}

          </Swiper>


          {/* Pagination */}
          <div className="category-pagination mt-7 flex items-center justify-center gap-3" />

        </div>

      </div>


      {/* ================= BOTTOM WAVE DESIGN ================= */}

      <div className="absolute bottom-0 left-0 w-full -z-10 pointer-events-none">

        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="h-[110px] sm:h-[140px] w-full"
          xmlns="http://www.w3.org/2000/svg"
        >

          <path
            d="M0 40 C180 50 220 130 470 120 C730 110 880 35 1100 60 C1240 75 1340 90 1440 50 L1440 150 L0 150 Z"
            fill="#e5f0ff"
          />

          <path
            d="M0 90 C190 95 290 145 540 140 C800 135 920 70 1120 80 C1280 85 1350 105 1440 85 L1440 150 L0 150 Z"
            fill="#c8e0fb"
          />

          <path
            d="M900 145 C1090 75 1280 15 1440 40"
            fill="none"
            stroke="#f58220"
            strokeWidth="7"
          />

        </svg>

      </div>


      {/* Custom Pagination Styling */}
      <style jsx global>{`
        .category-pagination .swiper-pagination-bullet {
          width: 11px;
          height: 11px;
          background: #c6ced9;
          opacity: 1;
          margin: 0 !important;
          transition: all 0.3s ease;
        }

        .category-pagination .swiper-pagination-bullet-active {
          width: 20px;
          border-radius: 20px;
          background: #104b91;
        }

        .category-swiper {
          overflow: visible;
        }
      `}</style>

    </section>
  );
}
