"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Landingpage/Reveal";
import { openQuoteForm } from "@/components/quoteFormEvents";
import { BiBadgeCheck, BiWrench } from "react-icons/bi";
import { BsArrowUpRight, BsEye } from "react-icons/bs";
import { FaGauge, FaIndianRupeeSign } from "react-icons/fa6";
import { FiTarget } from "react-icons/fi";
import { LuHeartHandshake, LuSettings2 } from "react-icons/lu";

const expertise = [
  {
    number: "01",
    title: "Electric Motor Solutions",
    description:
      "A broad range of motor and power transmission solutions for industrial applications.",
    points: [
      "Industrial electric motors",
      "AC and three-phase motors",
      "Geared motors and gearboxes",
      "Power transmission products",
      "Application-specific motor solutions",
    ],
  },
  {
    number: "02",
    title: "Commitment to Quality",
    description:
      "We work to provide motor solutions that deliver dependable performance and long-term value.",
    points: [
      "Reliable product performance",
      "Efficient operation",
      "Durable construction",
      "Consistent quality",
      "Application suitability",
      "Customer-focused service",
    ],
  },
  {
    number: "03",
    title: "Technical Expertise",
    description:
      "We help customers understand their requirements and select a suitable motor for their application.",
    points: [
      "Power and speed",
      "Torque and voltage",
      "Load and duty cycle",
      "Mounting requirements",
      "Operating conditions",
    ],
  },
];

const industries = [
  {
    number: "01",
    title: "Manufacturing",
    description:
      "Production machinery, processing equipment, and automated manufacturing systems.",
  },
  {
    number: "02",
    title: "Material Handling",
    description:
      "Conveyors, lifting systems, warehouse machinery, and other handling equipment.",
  },
  {
    number: "03",
    title: "Packaging",
    description:
      "Packaging machinery that requires controlled and consistent movement.",
  },
  {
    number: "04",
    title: "Engineering",
    description:
      "A variety of engineering machines and equipment across industrial operations.",
  },
];

const values = [
  {
    title: "Quality-Focused Solutions",
    description:
      "Motor solutions designed for reliable and efficient industrial operation.",
    icon: BiBadgeCheck,
  },
  {
    title: "Application-Based Guidance",
    description:
      "Assistance selecting suitable motor specifications for your requirements.",
    icon: LuSettings2,
  },
  {
    title: "Reliable Performance",
    description:
      "Dependable performance across demanding industrial applications.",
    icon: FaGauge,
  },
  {
    title: "Competitive Pricing",
    description:
      "Cost-effective motor solutions while maintaining dependable quality.",
    icon: FaIndianRupeeSign,
  },
  {
    title: "Technical Support",
    description:
      "Technical assistance during product selection and application planning.",
    icon: BiWrench,
  },
  {
    title: "Customer Satisfaction",
    description:
      "Long-term relationships built through responsive communication and service.",
    icon: LuHeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">
      <section
        style={{ backgroundImage: "url('/bghero.jpg')" }}
        className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-cover bg-center py-20 sm:min-h-[520px]"
      >
        <div className="absolute inset-0 bg-[#041C42]/80" />
        <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-orange-400/30" />
        <div className="absolute -right-12 -top-12 h-[280px] w-[280px] rounded-full border border-white/20" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-6xl rounded-3xl border border-white/15 bg-[#041C42]/25 p-6 text-white shadow-[0_24px_70px_rgba(0,0,0,0.3)] backdrop-blur-md sm:p-10">
              <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[2px] text-[#F58220]">
                <span className="h-[3px] w-10 rounded-full bg-[#F58220]" />
                About AD Motoronics
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl ">
                Powering industry with{" "}
                <span className="text-[#F58220]">reliable motors</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-blue-50 sm:text-lg">
                Engineering dependable electric motor and power transmission
                solutions for the needs of modern industry.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openQuoteForm}
                  className="rounded-xl bg-[#F58220] px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e66e0d]"
                >
                  Request a quote
                </button>
                <Link
                  href="/products"
                  className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white transition hover:border-[#F58220] hover:text-[#F58220]"
                >
                  Explore products
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-6 sm:py-12">
        <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-[#eef5ff] blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="group relative mx-auto w-full max-w-xl">
              <div className="absolute inset-5 rounded-[30px] bg-[#0751a5]/15 blur-2xl transition-transform duration-700 group-hover:scale-105" />
              <div className="relative">
                <div className="relative h-[340px] overflow-hidden rounded-[26px] bg-[#edf3f8] sm:h-[440px]">
                  <Image
                    src="/aboutimg1.webp"
                    alt="AD Motoronics three phase electric motor manufacturer in India"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 rounded-br-[28px] border-b-[5px] border-r-[5px] border-[#F58220]" />
              </div>
              <div className="mt-5 flex justify-start">
                <div className="rounded-2xl border border-[#012463]/10 bg-[#012463] px-5 py-4 text-white shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#F58220]">
                    AD Motoronics
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    Power · Precision · Performance
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[2px] text-[#ee8718]">
                <span className="h-[3px] w-10 rounded-full bg-[#F58220]" />
                Who we are
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102b4c] sm:text-4xl lg:text-[44px]">
                Trusted Electric Motor Manufacturer{" "}
                <span className="text-[#012463]">in India</span>
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
                <p>
                  AD Motoronics is a trusted electric motor manufacturer
                  dedicated to providing reliable, efficient, and
                  high-performance motor solutions for diverse industrial
                  applications. We focus on delivering quality electric motors
                  designed to meet the performance, durability, and operational
                  requirements of modern industries.
                </p>
                <p>
                  With a strong focus on engineering, product quality, and
                  customer satisfaction, we aim to build long-term relationships
                  with businesses looking for dependable industrial electric
                  motors and power transmission solutions.
                </p>
                <p>
                  Our products support manufacturing machinery, conveyors,
                  pumps, material handling equipment, packaging machines,
                  processing equipment, and automation systems.
                </p>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {["Industrial expertise", "Quality-focused", "Customer-first"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-slate-200 bg-[#f7faff] px-3 py-3 text-center text-sm font-bold text-[#102b4c]"
                    >
                      <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-[#F58220]" />
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>


      <section className="relative overflow-hidden bg-[#f4f8fc] py-6 sm:py-12">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          {/* Section Heading */}
          <Reveal>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#ee8718]">
                Our purpose
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">
                Guided by purpose,{" "}
                <span className="text-[#012463]">built on trust</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">

            {/* MISSION CARD */}
            <Reveal>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_18px_45px_rgba(16,43,76,0.08)] sm:p-10">

                {/* Top Orange Line */}
                <span className="absolute left-0 top-0 h-1.5 w-full bg-[#F58220]" />

                {/* Decorative Gear SVG */}
                <svg
                  className="pointer-events-none absolute -top-10 -right-10 z-0 h-56 w-56 rotate-12 text-[#F58220]/25 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M85 8H115L120 25C126 27 132 29 137 33L154 25L175 46L167 63C171 69 173 75 175 81L192 86V116L175 121C173 127 171 133 167 138L175 155L154 176L137 168C132 172 126 174 120 176L115 193H85L80 176C74 174 68 172 63 168L46 176L25 155L33 138C29 133 27 127 25 121L8 116V86L25 81C27 75 29 69 33 63L25 46L46 25L63 33C68 29 74 27 80 25L85 8Z"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="100"
                    cy="101"
                    r="43"
                    stroke="currentColor"
                    strokeWidth="8"
                  />
                  <circle
                    cx="100"
                    cy="101"
                    r="17"
                    stroke="currentColor"
                    strokeWidth="7"
                  />
                </svg>

                {/* Mission Content */}
                <div className="relative z-10">

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220] transition group-hover:bg-[#F58220] group-hover:text-white">
                    <FiTarget size={28} />
                  </div>

                  <p className="text-sm font-bold uppercase tracking-[1.5px] text-[#ee8718]">
                    What we do
                  </p>

                  <h3 className="mt-2 text-3xl font-extrabold text-[#102b4c]">
                    Our Mission
                  </h3>

                  <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
                    <p>
                      Our goal is to be a name people trust when it comes to
                      making motors. We want to create products that solve
                      technical challenges and ensure our customers are
                      completely satisfied.
                    </p>

                    <p>
                      We continuously improve our products and services to meet
                      the evolving needs of industries and machine manufacturers,
                      delivering dependable solutions that support their success.
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5 text-sm font-bold text-[#102b4c]">
                    <span className="h-1 w-8 rounded-full bg-[#F58220]" />
                    Reliable engineering
                  </div>

                </div>
              </article>
            </Reveal>

            {/* VISION CARD */}
            <Reveal delay={0.12}>
              <article className="group relative h-full overflow-hidden rounded-3xl bg-[#012463] p-7 text-white shadow-[0_18px_45px_rgba(16,43,76,0.18)] sm:p-10">

                {/* Background Circle */}
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F58220]/10 transition-transform duration-500 group-hover:scale-110" />

                {/* Decorative Gear SVG */}
                <svg
                  className="pointer-events-none absolute -top-10 -right-10 z-0 h-56 w-56 -rotate-12 text-[#60A5FA]/25 transition-transform duration-700 group-hover:-rotate-45 group-hover:scale-110"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M85 8H115L120 25C126 27 132 29 137 33L154 25L175 46L167 63C171 69 173 75 175 81L192 86V116L175 121C173 127 171 133 167 138L175 155L154 176L137 168C132 172 126 174 120 176L115 193H85L80 176C74 174 68 172 63 168L46 176L25 155L33 138C29 133 27 127 25 121L8 116V86L25 81C27 75 29 69 33 63L25 46L46 25L63 33C68 29 74 27 80 25L85 8Z"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="100"
                    cy="101"
                    r="43"
                    stroke="currentColor"
                    strokeWidth="8"
                  />
                  <circle
                    cx="100"
                    cy="101"
                    r="17"
                    stroke="currentColor"
                    strokeWidth="7"
                  />
                </svg>

                {/* Vision Content */}
                <div className="relative z-10">

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F58220] text-white">
                    <BsEye size={27} />
                  </div>

                  <p className="text-sm font-bold uppercase tracking-[1.5px] text-orange-300">
                    Where we&apos;re going
                  </p>

                  <h3 className="mt-2 text-3xl font-extrabold">
                    Our Vision
                  </h3>

                  <div className="mt-5 space-y-4 text-base leading-7 text-blue-100">
                    <p>
                      Our goal is to make{" "}
                      <strong className="text-white">AD Motoronics</strong> a
                      recognized{" "}
                      <strong className="text-orange-300">
                        electric motor manufacturer in India
                      </strong>
                      .
                    </p>

                    <p>
                      We want to be known for reliable products backed by
                      engineering skills, consistent quality, and a commitment
                      to customer satisfaction.
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 text-sm font-bold text-white">
                    <span className="h-1 w-8 rounded-full bg-[#F58220]" />
                    Building a better future
                  </div>

                </div>
              </article>
            </Reveal>

          </div>
        </div>
      </section>


      <section className="relative overflow-hidden bg-white py-6 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-9 max-w-3xl sm:mb-12">
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#ee8718]">
                Our expertise
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">
                Electric motor{" "}
                <span className="text-[#012463]">solutions</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                We provide reliable motor and power transmission solutions
                designed to meet the needs of different industrial applications.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.1}>
                <article
                  className={`group relative h-full overflow-hidden rounded-3xl border p-6 shadow-[0_14px_40px_rgba(16,43,76,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,43,76,0.13)] sm:p-8 ${index === 2
                      ? "border-[#012463] bg-[#012463] text-white"
                      : "border-slate-200 bg-white text-[#102b4c]"
                    }`}
                >
                  <span className="absolute left-0 top-0 h-1 w-full bg-[#F58220]" />
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold ${index === 2
                        ? "bg-[#F58220] text-white"
                        : "bg-orange-50 text-[#F58220]"
                      }`}
                  >
                    {item.number}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold sm:text-2xl">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-6 ${index === 2 ? "text-blue-100" : "text-slate-600"
                      }`}
                  >
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className={`flex items-start gap-3 text-sm ${index === 2 ? "text-blue-100" : "text-slate-600"
                          }`}
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F58220]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#f4f8fc] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <p className="text-base leading-7 text-slate-700 sm:text-lg">
                <strong className="text-[#102b4c]">
                  Need help choosing the right motor?
                </strong>{" "}
                Share your application requirements and our team can help you
                find a suitable solution.
              </p>
              <button
                type="button"
                onClick={openQuoteForm}
                className="shrink-0 rounded-xl bg-[#012463] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0751b5]"
              >
                Talk to our team
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#071b34] py-6 text-white sm:py-12">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/a.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b34] via-[#071b34]/95 to-[#071b34]/80" />
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#F58220]/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <Reveal>
            <div>
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#F58220]">
                Industries we serve
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                Supporting diverse{" "}
                <span className="text-[#F58220]">
                  industrial applications
                </span>
              </h2>
              <p className="mt-4 leading-7 text-blue-100">
                Our electric motor solutions support a wide range of industries,
                machinery, and applications that require reliable performance
                and power transmission.
              </p>
              <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-white/90">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F58220]/15 text-[#F58220]">
                  <BsArrowUpRight size={19} />
                </span>
                Solutions for demanding applications
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {industries.map((industry, index) => (
              <Reveal key={industry.number} delay={index * 0.08}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#F58220]/50 hover:bg-white/[0.09] sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#F58220]">
                      Industry {industry.number}
                    </span>
                    <BsArrowUpRight className="text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F58220]" />
                  </div>
                  <h3 className="text-lg font-bold">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100/75">
                    {industry.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f4f8fc] py-6 sm:py-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#ee8718]">
                Why choose us
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">
                Why choose{" "}
                <span className="text-[#012463]">AD Motoronics?</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                We combine reliable engineering, technical expertise, and
                customer-focused service to deliver dependable electric motor
                solutions.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={index * 0.07}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(16,43,76,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#F58220]/40 hover:shadow-[0_16px_38px_rgba(16,43,76,0.1)] sm:p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F58220] transition group-hover:bg-[#F58220] group-hover:text-white">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#102b4c]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        style={{ backgroundImage: "url('/ctabg.jpg')" }}
        className="relative isolate overflow-hidden bg-cover bg-center py-6 sm:py-12"
      >
        <div className="absolute inset-0 bg-[#041C42]/85" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#F58220]/20 blur-[100px]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-7 text-center text-white shadow-2xl backdrop-blur-md sm:p-12">
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#F58220]">
                Let&apos;s find the right solution
              </p>
              <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Looking for a reliable{" "}
                <span className="text-[#F58220]">
                  electric motor manufacturer?
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-blue-50 sm:text-lg">
                Whether you need AC motors, three-phase motors, or geared
                motors, AD Motoronics can help you find the right solution for
                your industrial application.
              </p>
              <p className="mt-5 font-semibold text-[#F58220]">
                Reliable electric motor solutions for industrial applications.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={openQuoteForm}
                  className="rounded-xl bg-[#F58220] px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e66e0d]"
                >
                  Request a quote
                </button>
                <Link
                  href="/products"
                  className="rounded-xl border border-white/30 px-7 py-3.5 font-bold text-white transition hover:border-[#F58220] hover:text-[#F58220]"
                >
                  Explore our products
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
