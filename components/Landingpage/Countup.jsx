
"use client";

import {
  FiAward,
  FiUsers,
  FiMapPin,
} from "react-icons/fi";
import { BsGear } from "react-icons/bs";

const stats = [
  {
    number: "25+",
    title: "Years of Experience",
    description: "Industry expertise",
    Icon: FiAward,
  },
  {
    number: "5000+",
    title: "Installations",
    description: "Successful projects",
    Icon: BsGear,
  },
  {
    number: "1000+",
    title: "Happy Clients",
    description: "Built on lasting trust",
    Icon: FiUsers,
  },
  {
    number: "Pan India",
    title: "Supply Network",
    description: "Serving across India",
    Icon: FiMapPin,
  },
];

export default function SustainabilityStrip() {
  return (
    <section className="w-full bg-[#fff]/50 py-6 md:py-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_35px_rgba(1,68,179,0.68)] lg:grid-cols-4">
          {stats.map(({ number, title, description, Icon }, index) => (
            <div
              key={title}
              className={`group relative flex flex-col items-center justify-center gap-3 px-3 py-7 text-center transition-all duration-300 hover:bg-[#405781]/[0.035] sm:flex-row sm:gap-4 sm:px-5 sm:text-left lg:py-9 lg:px-6 ${
                index % 2 === 0 ? "border-r border-gray-100" : ""
              } ${
                index < 2 ? "border-b border-gray-100 lg:border-b-0" : ""
              } ${
                index !== 3 ? "lg:border-r lg:border-gray-100" : "lg:border-r-0"
              }`}
            >
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#405781]/10 text-[#012463] transition-all duration-300 group-hover:bg-[#012463]! group-hover:text-white sm:h-19 sm:w-19 sm:rounded-2xl">
                <Icon className="text-xl sm:text-4xl" />
              </div>

              {/* Content */}
              <div className="min-w-0">
                <h3 className="text-xl font-extrabold tracking-tight text-[#012463] sm:text-2xl lg:text-[26px]">
                  {number}
                </h3>

                <p className="mt-0.5 text-xs font-bold text-gray-800 sm:text-base">
                  {title}
                </p>

                <p className="mt-1 hidden text-[11px] text-[#012463] sm:block">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
