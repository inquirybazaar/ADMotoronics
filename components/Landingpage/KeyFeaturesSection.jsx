
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  animate,
  useReducedMotion,
} from "framer-motion";

import {
  BadgeCheck,
  Wind,
  ShieldCheck,
  Volume2,
} from "lucide-react";

const features = [
  {
    percentage: 85,
    title: "Higher Operational Efficiency",
    Icon: BadgeCheck,
    description: "Optimized performance for demanding industrial operations.",
  },
  {
    percentage: 68,
    title: "Better Heat Dissipation",
    Icon: Wind,
    description: "Efficient cooling for consistent motor performance.",
  },
  {
    percentage: 92,
    title: "Longer Service Life",
    Icon: ShieldCheck,
    description: "Engineered for durability and dependable operation.",
    featured: true,
  },
  {
    percentage: 75,
    title: "Lower Vibration & Noise",
    Icon: Volume2,
    description: "Smooth operation with reduced vibration and noise.",
  },
];

// ANIMATED COUNTER - FIXED
function AnimatedCounter({ value, delay = 0 }) {
  const [count, setCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(value);
      return;
    }

    setCount(0);

    const controls = animate(0, value, {
      duration: 1.8,
      delay,
      ease: "easeOut",
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, delay, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {count}%
    </span>
  );
}

export default function KeyFeaturesSection({
  productImage = "/key.webp",
  productAlt = "AD Motoronics industrial electric motor with cooling fins",
}) {
  const prefersReducedMotion = useReducedMotion();

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 55,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="key-features"
      className="relative isolate overflow-hidden bg-[#f8f9fc] py-10 sm:py-12"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full border border-[#e7edf5] opacity-70" />

      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[400px] w-[400px] rounded-full border border-[#edf1f6]" />

      <div className="pointer-events-none absolute left-[-180px] top-[35%] -z-10 h-[400px] w-[400px] rounded-full bg-blue-100/30 blur-[100px]" />

      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
        >
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#f28b17]" />

            <span className="text-sm font-extrabold uppercase tracking-[2px] text-[#07509a] sm:text-base">
              Key Features
            </span>

            <span className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#f28b17]" />
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#142b42] sm:text-5xl ">
            Built for{" "}
            <span className="bg-gradient-to-r from-[#ed741a] to-[#f49b24] bg-clip-text text-transparent">
              Performance
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#626b77] sm:text-lg sm:leading-8">
            Advanced engineering that delivers efficiency, durability,
            and reliable operation for industrial applications.
          </p>
        </motion.div>

        {/* FEATURES + PRODUCT */}
        <div className="relative">

          {/* FEATURE CARDS */}
          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">

            {features.map((feature, index) => {
              const Icon = feature.Icon;

              return (
                <motion.div
                  key={feature.title}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: -12,
                          scale: 1.025,
                          transition: { duration: 0.3 },
                        }
                  }
                  className={`group relative flex min-h-[285px] flex-col items-center overflow-hidden rounded-tl-sm rounded-tr-sm rounded-br-2xl rounded-bl-2xl border p-7 text-center shadow-[0_8px_30px_rgba(16,42,75,0.04)] transition-all duration-500 hover:shadow-[0_20px_45px_rgba(16,42,75,0.12)] sm:min-h-[320px] lg:min-h-[355px] lg:pt-8 ${
                    feature.featured
                      ? "border-[#f5a027] bg-gradient-to-b from-[#ff9c12] via-[#ffb94e] to-[#fff5e7] lg:-translate-y-8"
                      : "border-[#e9edf3] bg-white hover:border-[#f4a03b]"
                  }`}
                >
                  {/* Hover background effect */}
                  <div
                    className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                      feature.featured
                        ? "bg-white/10"
                        : "bg-gradient-to-b from-[#fff7ed] to-transparent"
                    }`}
                  />

                  {/* Top accent */}
                  <div
                    className={`absolute left-0 top-0 h-[3px] w-full ${
                      feature.featured
                        ? "bg-white"
                        : "bg-gradient-to-r from-[#f18a16] to-transparent"
                    }`}
                  />

                  {/* Percentage */}
                  <div
                    className={`relative mb-5 text-5xl font-black tracking-tight sm:text-6xl lg:text-[68px] ${
                      feature.featured
                        ? "text-white"
                        : "text-[#142b42]"
                    }`}
                  >
                    <AnimatedCounter
                      value={feature.percentage}
                      delay={index * 0.15}
                    />
                  </div>

                  {/* Icon */}
                  <div
                    className={`relative mb-5 flex h-[62px] w-[62px] items-center justify-center rounded-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                      feature.featured
                        ? "bg-white/20 text-white"
                        : "bg-[#fff5e8] text-[#ed8a17]"
                    }`}
                  >
                    <Icon size={34} strokeWidth={2.2} />
                  </div>

                  {/* Title */}
                  <h3
                    className={`relative max-w-[210px] text-xl font-bold leading-snug sm:text-[21px] ${
                      feature.featured
                        ? "text-[#142b42]"
                        : "text-[#172c43]"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`relative mt-3 max-w-[230px] text-sm leading-6 ${
                      feature.featured
                        ? "text-[#34475c]"
                        : "text-[#7a8491]"
                    }`}
                  >
                    {feature.description}
                  </p>

                  {/* Bottom hover indicator */}
                  <div
                    className={`absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full transition-all duration-500 group-hover:w-1/2 ${
                      feature.featured
                        ? "bg-white"
                        : "bg-[#f18a16]"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* PRODUCT IMAGE AREA */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 65, scale: 0.92 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 1.1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-auto mt-8 flex w-full min-w-0 items-center justify-center lg:mt-[0px]"
          >
            {/* Decorative rings */}
            <div className="pointer-events-none absolute left-1/2 top-[55%] h-[180px] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#f2a02a]/40 sm:h-[250px]" />

            <div className="pointer-events-none absolute left-1/2 top-[55%] h-[145px] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#f2a02a]/25 sm:h-[210px]" />

            <div className="pointer-events-none absolute left-1/2 top-[55%] h-[110px] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#f2a02a]/20 sm:h-[170px]" />

            {/* Product image */}
            <motion.img
              src={productImage}
              alt={productAlt}
              loading="lazy"
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 1.055,
                      y: -8,
                      transition: { duration: 0.45 },
                    }
              }
              className="relative z-10 h-auto w-full max-w-[360px] object-contain drop-shadow-[0_20px_20px_rgba(20,43,66,0.13)] sm:max-w-[600px] lg:max-w-[900px]"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
