
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Database,
  Headset,
  Truck,
  MapPin,
  Users,
  ArrowRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

export default function AboutPreview() {
  const features = [
    {
      title: "Genuine &",
      subtitle: "Quality Products",
      icon: ShieldCheck,
    },
    {
      title: "Competitive",
      subtitle: "Pricing",
      icon: Database,
    },
    {
      title: "Expert",
      subtitle: "Technical Support",
      icon: Headset,
    },
    {
      title: "Fast",
      subtitle: "Delivery",
      icon: Truck,
    },
    {
      title: "Pan India",
      subtitle: "Supply",
      icon: MapPin,
    },
    {
      title: "Customer",
      subtitle: "Satisfaction",
      icon: Users,
    },
  ];

  const aboutImages = [
    {
      src: "/products/ai-e2-b14.webp",
      alt: "Industrial electric motor for heavy-duty applications",
    },
    {
      src: "/products/ai-e2-b35.webp",
      alt: "Three phase electric motor for industrial machinery",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full bg-[#f3f8ff] blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 xl:gap-12 items-center">

          {/* ================= LEFT IMAGE ================= */}

          <div className="lg:col-span-5 relative group">

            {/* Image Shadow */}
            <div className="absolute inset-5 rounded-[30px] bg-[#0751a5]/15 blur-2xl transition-all duration-700 group-hover:scale-105" />

            {/* Image Container */}
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] h-[360px] sm:h-[450px] lg:h-[510px] xl:h-[530px] bg-[#edf3f8]">

              <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop={true}
                speed={1000}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                }}
                className="w-full h-full"
              >
                {aboutImages.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center transition-transform duration-[5000ms] hover:scale-105"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#062b50]/30 to-transparent z-10 pointer-events-none" />

            </div>

            {/* Decorative Orange Accent */}
            <div className="absolute -bottom-3 -right-3 h-24 w-24 border-b-[5px] border-r-[5px] border-[#f58220] rounded-br-[28px] pointer-events-none" />

          </div>


          {/* ================= RIGHT CONTENT ================= */}

          <div className="lg:col-span-7 relative z-10">

            {/* Section Label */}
            <div className="flex items-center gap-4 mb-5">

              <span className="w-3 h-3 bg-[#f58220] rounded-[2px]" />

              <span className="text-[12px] sm:text-[14px] font-bold uppercase tracking-[4px] text-[#364256]">
                About AD Motoronics
              </span>

            </div>

            {/* Heading */}
            <h2 className="text-[34px] sm:text-[42px] lg:text-[43px] xl:text-[52px] leading-[1.12] font-extrabold tracking-[-1.5px] text-[#14233f]">

              Leading Electric Motor Manufacturer for

              <span className="block text-[#012463]">
                Quality & Reliability
              </span>

            </h2>

            {/* Description */}
            <div className="mt-6 space-y-3 text-[15px] sm:text-[16px] lg:text-[16px] leading-[1.65] text-[#273142]">

              <p>
                <strong className="font-bold text-[#17233c]">
                  AD Motoronics
                </strong>{" "}
                is a reliable electric motor manufacturer offering
                high-quality industrial electric motors, gearboxes, and power
                transmission solutions.
              </p>

              <p>
                We provide efficient and durable products designed to meet
                diverse industrial requirements, supported by technical
                expertise, competitive pricing, and dependable customer service
                across India.
              </p>

            </div>


            {/* ================= FEATURES GRID ================= */}

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 border-t border-[#e9edf2]">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className={`
                      group flex items-center gap-3 sm:gap-4 py-4 px-2 sm:px-3
                      transition-all duration-300 hover:bg-[#f7faff]
                      ${index % 3 !== 2 ? "sm:border-r border-[#e9edf2]" : ""}
                      ${index < 3 ? "border-b border-[#e9edf2]" : ""}
                      ${index % 2 === 0 ? "border-r border-[#e9edf2] sm:border-r" : ""}
                    `}
                  >

                    {/* Icon */}
                    <div className="flex h-[48px] w-[48px] sm:h-[60px] sm:w-[60px] shrink-0 items-center justify-center rounded-xl bg-[#eef6ff] transition-all duration-300 group-hover:bg-[#012463] group-hover:-translate-y-1">

                      <Icon
                        size={29}
                        strokeWidth={1.9}
                        className="text-[#012463] transition-colors duration-300 group-hover:text-white"
                      />

                    </div>

                    {/* Feature Text */}
                    <div className="min-w-0">

                      <p className="text-[13px] sm:text-[15px] lg:text-[14px] xl:text-[16px] font-semibold leading-5 text-[#17233c]">
                        {feature.title}
                      </p>

                      <p className="text-[13px] sm:text-[15px] lg:text-[14px] xl:text-[16px] font-bold leading-5 text-[#17233c]">
                        {feature.subtitle}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>


            {/* ================= CTA BUTTON ================= */}

            <div className="mt-7">

              <Link
                href="/about-us"
                className="group inline-flex items-center gap-5 rounded-xl bg-[#f58220] px-7 sm:px-5 py-3 text-white font-bold text-[15px] sm:text-[17px] shadow-[0_6px_18px_rgba(245,130,32,0.18)] transition-all duration-300 hover:bg-[#e96e0b] hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(245,130,32,0.25)]"
              >

                <span>Know More About Us</span>

                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e96e0b] transition-all duration-300 group-hover:bg-white group-hover:text-[#f58220]">

                  <ArrowRight
                    size={21}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </span>

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
