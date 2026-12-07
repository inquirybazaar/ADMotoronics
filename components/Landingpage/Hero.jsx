"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import { FiArrowRight, FiDownload } from "react-icons/fi";
import {
  BsLightningCharge,
  BsGear,
} from "react-icons/bs";
import { FaAward, FaCheckCircle } from "react-icons/fa";
import { openQuoteForm } from "@/components/quoteFormEvents";

export default function Hero() {
  // Only images change.
  // Text remains the same on every slide.
  const images = [
    "/123.webp",
    "/12345.webp",
  ];

  return (
    <section
      style={{ backgroundImage: "url('/bghero.jpg')" }}
      className="relative min-h-screen overflow-hidden bg-cover bg-center"
    >
      {/* ================= OVERLAY ================= */}

      <div className="absolute inset-0 bg-[#041C42]/75" />

      {/* ================= DECORATIVE BLUR ================= */}

      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="absolute right-[-250px] top-10 w-[700px] h-[700px] rounded-full bg-blue-600/20 blur-[140px]" />

      {/* ================= ROTATING RINGS ================= */}

      <div className="absolute right-20 top-1/2 hidden h-[650px] w-[650px] -translate-y-1/2 rounded-full border border-orange-500/60 animate-spin [animation-duration:40s] lg:block" />

      <div className="absolute right-40 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/30 animate-spin [animation-duration:30s] [animation-direction:reverse] lg:block" />

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:py-12">
        <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ================= LEFT ================= */}

          <div className="text-white">

            {/* Heading + Description */}

            <div className="animate-[fade_.6s_ease]">

              <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                High-Performance Electric Motors for Every Industrial Need
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-white sm:mt-8 sm:text-lg sm:leading-8">
                At AD Motoronics, we deliver dependable, energy-efficient
                electric motors engineered for powerful performance, long
                service life, and demanding industrial applications.
              </p>

              <p className="mt-5 text-sm font-semibold tracking-wide text-[#F58220] sm:mt-6 sm:text-base">
                Power • Precision • Performance
              </p>

            </div>

            {/* ================= CTA ================= */}

            <div className="mt-8 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap">

              <button
                type="button"
                onClick={openQuoteForm}
                className="group flex justify-center rounded-lg bg-[#F58220] px-5 py-3 text-base font-semibold text-white shadow-[0_25px_50px_rgba(0,160,255,.35)] transition hover:scale-105 sm:text-lg"
              >

                <span className="flex items-center gap-3">
                  Request Quote

                  <FiArrowRight className="group-hover:translate-x-1 transition" />
                </span>

              </button>

              <button type="button" className="flex justify-center rounded-lg border border-white/20 bg-orange-600/10 px-5 py-3 text-base font-semibold backdrop-blur-xl transition hover:bg-white/20 sm:px-7 sm:py-4 sm:text-lg">

                <span className="flex items-center gap-3">
                  Download Catalogue

                  <FiDownload />
                </span>

              </button>

            </div>

            {/* ================= TRUST ================= */}

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm sm:mt-12 sm:gap-8 sm:text-base">

              <div className="flex items-center gap-3">

                <FaAward className="text-yellow-400 text-2xl" />

                <span>
                  ISO 9001:2015 Certified
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-cyan-400 text-2xl" />

                <span>
                  25+ Years Experience
                </span>

              </div>

            </div>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="relative flex min-w-0 items-center justify-center">

            {/* Glow */}

            <div className="absolute h-[320px] w-[320px] rounded-full bg-cyan-400/20 blur-[100px] sm:h-[500px] sm:w-[500px] lg:h-[700px] lg:w-[700px] lg:blur-[140px]" />

            {/* ================= IMAGE SLIDER ================= */}

            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{
                crossFade: true,
              }}
              loop={true}
              speed={900}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
              }}
              className="w-full min-w-0"
            >

              {images.map((image, index) => (

                <SwiperSlide key={image}>

                  <div className="relative flex justify-center">

                    <Image
                      src={image}
                      alt={
                        index === 0
                          ? "AD Motoronics industrial electric motor manufacturer"
                          : "Three phase industrial electric motor by AD Motoronics"
                      }
                      width={820}
                      height={720}
                      priority={index === 0}
                      className="relative z-20 h-auto w-full max-w-[720px] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,.45)] animate-[float_5s_ease-in-out_infinite] sm:drop-shadow-[0_45px_70px_rgba(0,0,0,.55)]"
                    />

                  </div>

                </SwiperSlide>

              ))}

            </Swiper>

            {/* ================= COPPER CARD ================= */}

            <div className="absolute bottom-2 left-2 z-30 w-[calc(50%_-_0.5rem)] max-w-60 sm:bottom-1 sm:left-8 sm:w-60">

              <div className="bg-white p-2.5 shadow-2xl sm:p-6">

                <div className="flex items-center gap-2 sm:gap-3">

                  <BsGear className="shrink-0 text-2xl text-[#F58220] sm:text-3xl" />

                  <div>

                    <h4 className="text-xs font-bold text-slate-800 sm:text-base">
                      100% Copper
                    </h4>

                    <p className="text-[10px] leading-4 text-slate-500 sm:text-sm sm:leading-normal">
                      Winding Technology
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= PROTECTION CARD ================= */}

            <div className="absolute bottom-2 right-2 z-30 w-[calc(50%_-_0.5rem)] max-w-60 sm:bottom-5 sm:right-8 sm:w-60">

              <div className="bg-[#012463] p-2.5 text-white shadow-2xl sm:p-6">

                <div className="flex items-center gap-2 sm:gap-3">

                  <BsLightningCharge className="shrink-0 animate-pulse text-2xl sm:text-3xl" />

                  <div>

                    <h4 className="text-xs font-bold sm:text-base">
                      IP55 Protection
                    </h4>

                    <p className="text-[10px] leading-4 text-cyan-100 sm:text-sm sm:leading-normal">
                      Industrial Grade Build
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ================= DECORATIVE LINES ================= */}

      <div className="absolute left-0 top-0 w-full h-full pointer-events-none">

        <div className="absolute left-20 top-24 hidden h-px w-40 bg-gradient-to-r from-cyan-400 to-transparent opacity-40 sm:block" />

        <div className="absolute bottom-40 right-20 hidden h-px w-56 bg-gradient-to-l from-cyan-400 to-transparent opacity-40 sm:block" />

      </div>

      {/* ================= ANIMATIONS ================= */}

      <style jsx global>{`

        @keyframes fade {
          from {
            opacity: 0;
            transform: translateY(35px);
          }

          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-18px);
          }

          100% {
            transform: translateY(0px);
          }
        }

        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 0 rgba(34, 211, 238, 0.2);
          }

          50% {
            box-shadow: 0 0 60px rgba(34, 211, 238, 0.35);
          }

          100% {
            box-shadow: 0 0 0 rgba(34, 211, 238, 0.2);
          }
        }

      `}</style>

    </section>
  );
}