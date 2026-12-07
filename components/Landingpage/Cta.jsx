"use client";

import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { openQuoteForm } from "@/components/quoteFormEvents";
import { FaWhatsapp } from "react-icons/fa";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0">

        <Image
          src="/ctabg.jpg"
          alt="Industrial Background"
          fill
          priority
          className="object-cover"
        />

      </div>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-[#0b1b35]/70"></div>

      {/* Content */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">

        <div className="flex min-h-[420px] items-center justify-center py-14 sm:py-12">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-xs font-medium uppercase leading-5 tracking-[1.5px] text-gray-200 sm:text-sm sm:tracking-[2px] md:text-base">
              GENERATING MORE VALUE AT EVERY LEVEL AND BUILDING A BETTER WORLD FOR EVERYONE
            </span>

            <h2 className="mt-5 text-3xl font-light leading-tight text-white sm:mt-8 sm:text-4xl md:text-6xl">

              Looking for a quality and affordable
              <br className="hidden sm:block" />

              services for{" "}

              <span className="font-extrabold">
                your next project?
              </span>

            </h2>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={openQuoteForm}
                className="rounded-full bg-[#F58220] px-6 py-3 text-base font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#e66e0d] sm:text-lg"
              >
                Get a Quote
              </button>

              <a
                href="tel:+919873933882"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white/10 sm:text-lg"
              >
                <Phone size={19} />
                Call Us
              </a>

              <a
                href={`https://wa.me/919873933882?text=${encodeURIComponent(
                  "Hello, I would like to know more about your products."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#1fb95a] sm:text-lg"
              >
                <FaWhatsapp size={25} />
                WhatsApp
              </a>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}