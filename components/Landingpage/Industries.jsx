"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
  FaIndustry,
  FaOilCan,
  FaBolt,
  FaWarehouse,
  FaCogs,
  FaTruckMoving,
  FaWater,
  FaFlask,
} from "react-icons/fa";

export default function IndustriesSection() {
  const industries = [
    {
      title: "Cement",
      image: "/cement.jpg",
      icon: <FaIndustry />,
    },
    {
      title: "Textile",
      image: "/textile.jpg",
      icon: <FaOilCan />,
    },
    {
      title: "packaging",
      image: "/pack.jpeg",
      icon: <FaBolt />,
    },
    {
      title: "Pharmaceuticals",
      image: "/Pharmaceuticals.jpg",
      icon: <FaWarehouse />,
    },
    {
      title: "Steel ",
      image: "/steel.jfif",
      icon: <FaCogs />,
    },
    {
      title: "Mining",
      image: "/mining.jfif",
      icon: <FaTruckMoving />,
    },
   
    {
      title: "Chemical",
      image: "/chemical.jfif",
      icon: <FaFlask />,
    },
  ];

  return (
    <section className="overflow-hidden bg-[#F7F9FC] py-8 sm:py-10">
      <div className="mx-auto w-full max-w-[1450px] px-4 sm:px-6 lg:px-12">

        <div className="mb-8 text-center sm:mb-10">

          <span className="text-sm font-semibold uppercase tracking-[2px] text-[#F58220] sm:text-base sm:tracking-[4px]">
            Industries We Serve
          </span>

          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight text-black sm:text-4xl lg:text-5xl">
            Electric Motor Solutions
            <span className="block text-[#012463]">for Every Industry</span>
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
           <strong>AD Motoronics</strong> provides <strong> high-quality electric motors and power transmission solutions</strong> designed for efficient performance, reliable operation, and long service life across diverse industrial applications.
          </p>

        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={25}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
         
          breakpoints={{
            0: {
              slidesPerView: 1.08,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
        >
          {industries.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="group relative h-[350px] cursor-pointer overflow-hidden rounded-2xl shadow-xl sm:h-[390px] lg:h-[430px]">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#08254F] via-[#08254F]/40 to-transparent" />

                <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#012463] text-2xl text-white transition group-hover:rotate-12 sm:mb-6 sm:h-16 sm:w-16 sm:text-3xl">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <div className="mt-4 w-14 h-1 bg-[#F58220] group-hover:w-28 transition-all duration-500" />

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}