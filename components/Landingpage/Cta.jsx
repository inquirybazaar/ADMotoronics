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

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-center min-h-[420px]">

          <div className="text-center">

            <span className="uppercase tracking-[2px] text-gray-200 text-sm md:text-base font-medium">
              GENERATING MORE VALUE AT EVERY LEVEL AND BUILDING A BETTER WORLD FOR EVERYONE
            </span>

            <h2 className="mt-8 text-white font-light leading-tight text-4xl md:text-6xl ">

              Looking for a quality and affordable
              <br />

              services for{" "}

              <span className="font-extrabold">
                your next project?
              </span>

            </h2>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openQuoteForm}
                className="rounded-full bg-[#F58220] px-6 py-3 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#e66e0d]"
              >
                Get a Quote
              </button>

              <a
                href="tel:+919873933882"
                className="inline-flex rounded-full items-center gap-2 rounded border border-white/60 px-6 py-3 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white/10"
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
                className="inline-flex rounded-full items-center gap-2 rounded bg-[#25D366] px-6 py-3 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#1fb95a]"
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