
"use client";

import Image from "next/image";
import {
  Check,
  Settings,
  Database,
  Zap,
  Headset,
  Clock,
  ShieldCheck,
} from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Quality-Focused Manufacturing",
      desc: "Electric motors designed for reliable industrial performance.",
    },
    {
      title: "High Performance",
      desc: "Efficient motor solutions for demanding applications.",
    },
    {
      title: "Durable Products",
      desc: "Built for long-term and consistent operation.",
    },
    {
      title: "Technical Expertise",
      desc: "Assistance in selecting the right motor according to application requirements.",
    },
    
    
  ];

  const features = [
    {
      title: "High-Quality",
      subtitle: "Electric Motors",
      icon: Settings,
    },
    {
      title: "Competitive &",
      subtitle: "Transparent Pricing",
      icon: Database,
    },
    {
      title: "Pan India",
      subtitle: "Delivery",
      icon: Zap,
    },
    {
      title: "Technical Expertise",
      subtitle: "& Consultation",
      icon: Headset,
    },
    {
      title: "Fast Customer",
      subtitle: "Response",
      icon: Clock,
    },
    {
      title: "Reliable",
      subtitle: "After-Sales Support",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#fbfcfe] py-12 sm:py-14 lg:py-16">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#fff7ee] blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[450px] h-[250px] rounded-full bg-[#eef5ff] blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">

          {/* ================= LEFT CONTENT ================= */}

          <div className="lg:col-span-6 relative z-10">

            {/* Section Label */}
            <div className="flex items-center gap-4 mb-4">

              <span className="w-12 h-[5px] rounded-full bg-[#f58220]" />

              <span className="text-sm sm:text-base font-bold tracking-[2px] uppercase text-[#ee8718]">
                Why Choose Us
              </span>

            </div>

            {/* Heading */}
            <h2 className="text-[34px] sm:text-[42px] xl:text-[48px] leading-[1.12] tracking-[-1.5px] font-extrabold text-[#122746]">

              Trusted Industrial

              <span className="block">
                Power Transmission
              </span>

              <span className="relative inline-block text-[#012463]">
                Solutions

                <span className="absolute -bottom-3 left-0 w-full h-[7px] border-t-[5px] border-[#f58220] rounded-[100%] rotate-[-2deg]" />
              </span>

            </h2>

            {/* Reasons List */}
            <div className="mt-8 space-y-3.5 sm:space-y-4">

              {reasons.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3.5"
                >

                  {/* Check Icon */}
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#fff7ed] transition-all duration-300 group-hover:bg-[#f58220] group-hover:scale-105">

                    <Check
                      size={25}
                      strokeWidth={3}
                      className="text-[#f58220] transition-colors duration-300 group-hover:text-white"
                    />

                  </div>

                  {/* Text */}
                  <p className="pt-1 text-[15px] sm:text-[17px] leading-[1.55] text-[#27364c]">

                    <strong className="font-bold text-[#142846]">
                      {item.title}
                    </strong>

                    <span> – {item.desc}</span>

                  </p>

                </div>
              ))}

            </div>

            {/* Divider */}
            <div className="mt-7 border-t-2 border-[#e5eaf1]" />

            {/* ================= BOTTOM FEATURES ================= */}

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3">

              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className={`
                      group flex items-center gap-3 py-3 px-2
                      transition-all duration-300 hover:bg-[#f3f8ff]
                      ${index % 3 !== 2 ? "sm:border-r border-[#e1e7ee]" : ""}
                      ${index < 3 ? "border-b border-[#e1e7ee]" : ""}
                      ${index % 2 === 0 ? "border-r border-[#e1e7ee] sm:border-r" : ""}
                    `}
                  >

                    {/* Icon Box */}
                    <div className="flex h-[48px] w-[48px] sm:h-[54px] sm:w-[54px] shrink-0 items-center justify-center rounded-xl bg-[#eaf4ff] transition-all duration-300 group-hover:bg-[#012463] group-hover:-translate-y-1">

                      <Icon
                        size={27}
                        strokeWidth={1.9}
                        className="text-[#012463] transition-colors duration-300 group-hover:text-white"
                      />

                    </div>

                    {/* Feature Text */}
                    <div className="min-w-0">

                      <p className="text-[12px] sm:text-[14px] font-semibold leading-5 text-[#142846]">
                        {item.title}
                      </p>

                      <p className="text-[12px] sm:text-[14px] font-bold leading-5 text-[#142846]">
                        {item.subtitle}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>


          {/* ================= RIGHT IMAGE ================= */}

          <div className="lg:col-span-6 relative mt-3 lg:mt-0">

            {/* Orange Decorative Shape */}
            <div className="absolute -top-4 -right-3 sm:-right-5 w-[95%] h-[95%] rounded-tl-[35px] rounded-tr-[35px] rounded-br-[35px] bg-[#f58220]" />

            {/* Image Shadow */}
            <div className="absolute inset-5 rounded-[30px] bg-[#123e72]/20 blur-2xl" />

            {/* Main Image */}
            <div className="relative mr-2 sm:mr-3 overflow-hidden rounded-[25px] sm:rounded-[30px] border-[5px] border-white shadow-[0_15px_40px_rgba(20,45,75,0.12)]">

              <Image
                src="/dd.jpeg"
                alt="AD Motoronics Industrial Electric Motor Stators"
                width={900}
                height={1000}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-[400px] sm:h-[520px] lg:h-[590px] xl:h-[640px] object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
              />

            </div>

            {/* ================= EXPERIENCE CARD ================= */}

            <div className="absolute -bottom-5 right-0 sm:-right-2 z-20">

              {/* Orange Shadow */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[25px] bg-[#f58220]" />

              {/* Blue Card */}
              <div className="relative min-w-[205px] sm:min-w-[245px] rounded-[23px] border-[4px] border-white bg-[#012463] px-6 sm:px-8 py-5 sm:py-6 text-white shadow-xl">

                <h3 className="text-[48px] sm:text-[62px] leading-none font-black tracking-tight">
                  25+
                </h3>

                <p className="mt-2 text-[16px] sm:text-[18px] leading-[1.4] font-bold">
                  Years of
                  <br />
                  Industry Experience
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
