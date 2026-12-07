
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { categories } from "@/Data";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const footerProducts = categories
    .flatMap((category) => category.products || [])
    .slice(0, 6);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden bg-[#062B57] text-white">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/footer-bg.jpg')" }}
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#062B57] via-[#0A4D8C] to-[#062B57]" />

      {/* Watermark */}
      <h2 className="absolute inset-0 top-0 hidden select-none items-center justify-center text-[120px] font-black text-white/5 xl:flex">
        AD MOTORONICS
      </h2>

      <div className="relative mx-auto w-full max-w-[1500px] px-6 py-10 md:px-10 lg:px-12">
        {/* Top Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Company Information */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Image
              src="/newlogo.png"
              alt="AD Motoronics electric motor logo"
              width={320}
              height={170}
              className="mb-6 h-auto w-[220px] rounded-sm bg-white"
            />

            <p className="text-[15px] leading-7 text-gray-300">
              AD Motoronics provides electric motors and power transmission
              solutions for a range of industrial applications. With a focus on
              dependable performance, efficiency, and durability, the company
              serves the needs of businesses looking for reliable motors,
              gearboxes, and related equipment for their operations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="relative mb-8 text-2xl font-bold">
              Quick Links
              <span className="absolute -bottom-3 left-0 h-1 w-14 bg-[#F58220]" />
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li>
                <Link href="/" className="transition hover:text-[#F58220]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-[#F58220]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-[#F58220]"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-[#F58220]"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="transition hover:text-[#F58220]"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#F58220]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="relative mb-8 text-2xl font-bold">
              Our Products
              <span className="absolute -bottom-3 left-0 h-1 w-14 bg-[#F58220]" />
            </h3>

            <ul className="space-y-3 text-gray-300">
              {footerProducts.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    className="block leading-6 transition hover:text-[#F58220]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="relative mb-8 text-2xl font-bold">
              Categories
              <span className="absolute -bottom-3 left-0 h-1 w-14 bg-[#F58220]" />
            </h3>

            <ul className="space-y-3 text-gray-300">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.id}`}
                    className="block leading-6 transition hover:text-[#F58220]"
                  >
                    {category.name.replace("Casting", "Cast").trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Row */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Phone */}
            <div className="flex flex-col items-start rounded-2xl bg-white/5 p-5 transition duration-300 hover:bg-white/10">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-2xl text-white">
                <FaPhoneAlt />
              </div>

              <div className="flex flex-col items-start">
                <h4 className="mb-3 text-lg font-semibold sm:text-xl">
                  Call Us
                </h4>

                <div className="flex flex-col gap-2 text-sm text-gray-300 sm:text-base">
                  <a
                    href="tel:+919873933882"
                    className="transition hover:text-[#F58220]"
                  >
                    +91 9873933882
                  </a>

                  <a
                    href="tel:+919953738992"
                    className="transition hover:text-[#F58220]"
                  >
                    +91 9953738992
                  </a>

                  <a
                    href="tel:+919810013496"
                    className="transition hover:text-[#F58220]"
                  >
                    +91 9810013496
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col items-start rounded-2xl bg-white/5 p-5 transition duration-300 hover:bg-white/10">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-2xl text-white">
                <FaEnvelope />
              </div>

              <div className="flex flex-col items-start">
                <h4 className="mb-3 text-lg font-semibold sm:text-xl">
                  Email Us
                </h4>

                <a
                  href="mailto:admotoronic@gmail.com"
                  className="break-all text-sm text-gray-300 transition hover:text-[#F58220] sm:text-base"
                >
                  admotoronic@gmail.com
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col items-start rounded-2xl bg-white/5 p-5 transition duration-300 hover:bg-white/10">
              <div className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 text-2xl text-white">
                <FaMapMarkerAlt />
              </div>

              <div className="flex flex-col items-start">
                <h4 className="mb-3 text-lg font-semibold sm:text-xl">
                  Office Address
                </h4>

                <a href="google.com/maps/place/A+D+Motoronics/@28.7003975,77.1743001,17z/data=!3m1!4b1!4m6!3m5!1s0x390d033e77ee9019:0xb2f41a40a0fe379d!8m2!3d28.7003975!4d77.1743001!16s%2Fg%2F11_0v7m00l?entry=tts&g_ep=EgoyMDI2MTIwMi4wIOC7DCoASAFQAw%3D%3D&skid=4550f611-fbaf-4444-9bb0-4967b9af7196" className="text-start text-sm leading-6 text-gray-300 sm:text-base">
                  A-91, Group Industrial Area,
                  <br />
                  Wazirpur Industrial Area,
                  <br />
                  Delhi - 110052
                </a>
                <p className="mt-3 text-sm font-semibold text-white sm:text-base">
                  GSTIN: 07CBEPS4253G2ZJ
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative border-t border-white/10 bg-[#041E3E]">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
            <p className="text-center text-gray-300 lg:text-left">
              © {new Date().getFullYear()} AD Motoronics. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-gray-300">
              <Link
                href="/privacy-policy"
                className="text-center transition hover:text-[#F58220]"
              >
                Website Designed By Inquiry Bazaar Pvt. Ltd. <a className="font-bold text-amber-600" href="https://inquirybazaar.com/"> B2B Marketplace </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
