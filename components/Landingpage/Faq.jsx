"use client";

import { useState } from "react";
import Link from "next/link";
import { openQuoteForm } from "@/components/quoteFormEvents";
import {
  ChevronDown,
  HelpCircle,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";

const faqs = [
  {
    q: "What types of electric motors does AD Motoronics manufacture?",
    a: (
      <>
        AD Motoronics offers a range of{" "}
        <strong>industrial electric motors</strong> designed for different
        applications, including manufacturing machinery, conveyors, pumps,
        material handling systems, and other industrial equipment.
      </>
    ),
  },
  {
    q: "How do I choose the right electric motor for my application?",
    a: (
      <>
        The right motor depends on factors such as <strong> power, speed, torque,
        voltage, load, duty cycle, and mounting arrangement. </strong> Our technical
        team can help you select a suitable motor based on your application
        requirements.
      </>
    ),
  },
  {
    q: "Does AD Motoronics supply electric motors across India?",
    a: (
      <>
        Yes, AD Motoronics provides <strong> electric motor solutions across India, </strong> 
        serving customers from various industrial sectors and locations.
      </>
    ),
  },
  {
    q: "Does AD Motoronics provide technical and after-sales support?",
    a: (
      <>
        Yes. We provide <strong> technical consultation and after-sales support </strong> to
        help customers with product selection, installation-related
        requirements, and ongoing motor performance.
      </>
    ),
  },
   {
    q: "What types of electric motors does AD Motoronics manufacture?",
    a: (
      <>
        AD Motoronics offers a range of{" "}
        <strong>industrial electric motors</strong> designed for different
        applications, including manufacturing machinery, conveyors, pumps,
        material handling systems, and other industrial equipment.
      </>
    ),
  },
   {
    q: "How do I choose the right electric motor for my application?",
    a: (
      <>
        The right motor depends on factors such as <strong> power, speed, torque,
        voltage, load, duty cycle, and mounting arrangement. </strong> Our technical
        team can help you select a suitable motor based on your application
        requirements.
      </>
    ),
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7FBFF] to-white py-6 md:py-12">
      {/* Background Decorations */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40" />

      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-50" />

      <div className="relative mx-auto w-full max-w-[1450px] px-5 sm:px-6">
        {/* Heading */}
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#012463]/10 px-5 py-2 text-sm font-bold uppercase tracking-[1.5px] text-[#012463]">
            <HelpCircle size={18} />
            Frequently Asked Questions
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#102b4c] md:text-5xl">
            Have Questions?
            <span className="text-[#F58220]"> We Have Answers</span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 md:text-lg">
            Find answers to the most common questions regarding our electric
            motors, installation, warranty, maintenance, and industrial
            motor solutions.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
          {/* FAQ */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const open = active === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    open
                      ? "border-[#012463] shadow-[0_12px_35px_rgba(1,36,99,0.12)]"
                      : "border-slate-200 hover:border-[#012463]/40"
                  }`}
                >
                  {/* Question */}
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActive(open ? null : index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left md:px-7"
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                      {/* Number */}
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold transition-all duration-300 md:h-12 md:w-12 ${
                          open
                            ? "bg-[#F58220] text-white"
                            : "bg-[#012463]/10 text-[#012463]"
                        }`}
                      >
                        {index + 1}
                      </div>

                      <h3 className="text-base font-bold leading-6 text-[#102b4c] md:text-lg">
                        {faq.q}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`ml-3 shrink-0 transition-transform duration-300 ${
                        open ? "rotate-180 text-[#F58220]" : "text-slate-400"
                      }`}
                      size={24}
                    />
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-500 ${
                      open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-6 md:pl-[92px] md:pr-12">
                        <p className="text-base leading-7 text-slate-600">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Support Card */}
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[24px] bg-[#102b4c] shadow-[0_18px_45px_rgba(16,43,76,0.18)]">
              <div className="border-b border-white/10 px-6 py-7 md:px-7">
                <span className="inline-block rounded-full bg-[#F58220] px-4 py-1.5 text-xs font-bold uppercase tracking-[1.2px] text-white">
                  Expert Assistance
                </span>
                <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white">
                  Need Help Choosing a Motor?
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Speak with our team for the right motor solution for your application.
                </p>
              </div>

              <div className="space-y-3 px-5 py-5 md:px-6">
                <a
                  href="tel:+919873933882"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-white transition hover:border-[#F58220]/60 hover:bg-white/[0.11]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F58220]">
                    <Phone size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[1px] text-slate-300">
                      Call Us
                    </span>
                    <span className="mt-1 block font-bold">+91 98739 33882</span>
                  </span>
                </a>

                <a
                  href="mailto:admotoronic@gmail.com"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-white transition hover:border-[#F58220]/60 hover:bg-white/[0.11]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#012463]">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[1px] text-slate-300">
                      Email Us
                    </span>
                    <span className="mt-1 block break-all font-bold">
                      admotoronic@gmail.com
                    </span>
                  </span>
                </a>

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-1">
                  <button
                    type="button"
                    onClick={openQuoteForm}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#F58220] px-5 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e66e0d]"
                  >
                    Get a Quote
                    <ArrowRight size={18} />
                  </button>

                  <a
                    href="tel:+919873933882"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-4 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
                  >
                    <Phone size={17} />
                    Contact Now
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}