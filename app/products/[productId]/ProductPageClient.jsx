"use client";

import React, { useEffect, useRef, useState } from "react";
import { categories } from "@/Data";
import axios from "axios";
import Image from "next/image";
import Head from "next/head";
import { redirect } from "next/navigation";
import { openQuoteForm } from "@/components/quoteFormEvents";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  Shield,
  Droplet,
  Zap,
  Cog,
  CheckCircle2,
  Download,
  Phone,
  ArrowRight,
  Info,
} from "lucide-react";
import RelatedProducts from "./RelatedProducts";
import CTASection from "@/components/Landingpage/Cta";

export default function ProductPage({ params }) {
  const { productId } = React.use(params);

  const allProducts = categories.flatMap((c) => c.products);
  const product = allProducts.find((p) => p.id === productId);

  if (!product) redirect("/");

  const [activeImage, setActiveImage] = useState(product.image[0]);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);
  const pageRef = useRef(null);
  const imageFrameRef = useRef(null);

  const handleFormChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (formLoading) return;

    setFormLoading(true);
    setFormError("");
    setFormSuccess(false);

    try {
      const { data } = await axios.post("https://brandbnalo.com/api/form/add", {
        platform: `${window.location.hostname}${window.location.pathname}`,
        platformEmail: "admotoronic@gmail.com",
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        place: "N/A",
        product: product.name,
        message: formData.message || "N/A",
      });

      if (!data?.success) {
        setFormError(data?.message || "Submission failed. Please try again.");
        return;
      }

      setFormData({ name: "", email: "", phone: "", message: "" });
      setFormSuccess(true);
    } catch (submitError) {
      console.error("Product inquiry submission error:", submitError);
      setFormError(
        submitError?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setFormLoading(false);
    }
  };

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-gsap='hero-eyebrow']", {
          y: 22,
          autoAlpha: 0,
          duration: 0.55,
        })
        .from(
          "[data-gsap='hero-title']",
          { y: 42, autoAlpha: 0, duration: 0.75 },
          "-=0.25"
        )
        .from(
          "[data-gsap='hero-description']",
          { y: 22, autoAlpha: 0, duration: 0.6 },
          "-=0.4"
        );

      gsap.from("[data-gsap='gallery']", {
        y: 28,
        autoAlpha: 0,
        duration: 0.75,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.utils.toArray("[data-gsap='description-item']").forEach((element) => {
        gsap.from(element, {
          y: 20,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });

      gsap.utils.toArray("[data-gsap='reveal']").forEach((element) => {
        gsap.from(element, {
          y: 34,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, page);

    return () => context.revert();
  }, []);

  const selectImage = (image) => {
    setActiveImage(image);
    setZoom(false);
    if (
      imageFrameRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        imageFrameRef.current,
        { scale: 0.97, autoAlpha: 0.75 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.4,
          ease: "power2.out",
          overwrite: true,
        }
      );
    }
  };

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;

    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setOrigin(`${x}% ${y}%`);
  };

  const features = [
    {
      icon: <Droplet size={34} />,
      title: "High Water Flow",
      desc: "Designed for maximum water discharge with excellent pressure.",
    },
    {
      icon: <Shield size={34} />,
      title: "Rust Resistant",
      desc: "Premium corrosion resistant body ensures longer life.",
    },
    {
      icon: <Zap size={34} />,
      title: "Energy Efficient",
      desc: "Consumes less electricity while delivering higher output.",
    },
    {
      icon: <Cog size={34} />,
      title: "Low Maintenance",
      desc: "Heavy-duty engineering minimizes servicing requirements.",
    },
  ];

  return (
    <div ref={pageRef} className="product-page">
      <Head>
        <title>{product.metaTitle || product.name}</title>

        <meta
          name="description"
          content={product.metaDescription || product.name}
        />
      </Head>

      {/* HERO */}

      <section className="relative min-h-[360px] overflow-hidden sm:min-h-[420px] lg:min-h-[480px] lg:h-[60vh]">

        <Image
          src="/bghero.webp"
          fill
          priority
          alt={product.name}
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#062B57]/80" />

        <div className="relative z-10 flex h-full items-center py-12 sm:py-16 lg:py-0">

          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">

            <span
              data-gsap="hero-eyebrow"
              className="text-xs font-semibold uppercase tracking-[2px] text-[#F58220] sm:text-sm sm:tracking-[4px]"
            >
              Premium Industrial Pump
            </span>

            <h1
              data-gsap="hero-title"
              className="mt-4 break-words text-3xl font-extrabold leading-tight text-white sm:mt-5 sm:text-5xl lg:text-7xl"
            >
              {product.name}
            </h1>

            <p
              data-gsap="hero-description"
              className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:mt-8 sm:text-xl sm:leading-9"
            >
              High-performance Aluminium IE2 B3 three phase motor designed for reliable operation, energy efficiency and smooth performance across industrial applications.
            </p>

          </div>

        </div>

      </section>

      {/* PRODUCT */}


      <section className="bg-[#edf5fc] py-6 sm:py-10 lg:py-16">
  <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-5 lg:px-10">

 <div className="grid items-start gap-5 sm:gap-6 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-8">

      {/* =========================================
          LEFT SIDE - IMAGE GALLERY (60%)
      ========================================= */}

      <div
        data-gsap="gallery"
        className="w-full min-w-0 lg:sticky lg:top-24 lg:self-start"
      >
        <div
          className="relative flex flex-col gap-3 rounded-[20px]
          border border-slate-200 bg-white p-3
          shadow-[0_12px_35px_rgba(16,43,76,0.12)]
          sm:rounded-[28px] sm:p-4
          lg:h-[580px] lg:flex-row lg:gap-0
          xl:h-[620px]"
        >

          {/* THUMBNAIL GALLERY */}

          <div
            className="order-2 flex w-full min-w-0 shrink-0
            items-center gap-2
            lg:order-1 lg:w-[86px] lg:flex-col
            lg:justify-between lg:px-1 lg:py-2"
          >

            {/* Previous Button - Mobile */}

            {product.image.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => {
                  const current = product.image.findIndex(
                    (img) => img.src === activeImage.src
                  );

                  const previous =
                    (current - 1 + product.image.length) %
                    product.image.length;

                  selectImage(product.image[previous]);
                }}
                className="flex h-8 w-8 shrink-0 items-center
                justify-center rounded-full bg-[#dce8f7]
                text-[#102b4c] transition hover:bg-[#012463]
                hover:text-white lg:hidden"
              >
                <ArrowRight size={17} className="rotate-180" />
              </button>
            )}

            {/* Thumbnail Images */}

            <div
              className="flex min-w-0 flex-1 gap-2 overflow-x-auto
              scroll-smooth py-1
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              sm:gap-3 lg:w-full lg:flex-col
              lg:overflow-x-hidden lg:overflow-y-auto lg:py-0"
            >
              {product.image.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View product image ${i + 1}`}
                  aria-pressed={activeImage.src === img.src}
                  onClick={() => selectImage(img)}
                  className={`relative h-[60px] w-[60px] shrink-0
                    overflow-hidden rounded-xl border-2
                    bg-[#edf5fc] transition-all duration-300
                    sm:h-[72px] sm:w-[72px]
                    ${
                      activeImage.src === img.src
                        ? "border-[#F58220] shadow-[0_4px_12px_rgba(245,130,32,0.25)]"
                        : "border-[#dbe6f2] hover:border-[#012463]"
                    }`}
                >
                  <Image
                    src={img.src}
                    fill
                    sizes="72px"
                    alt={img.alt || product.name}
                    className="object-contain p-1.5"
                  />
                </button>
              ))}
            </div>

            {/* Previous Button - Desktop */}

            {product.image.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => {
                  const current = product.image.findIndex(
                    (img) => img.src === activeImage.src
                  );

                  const previous =
                    (current - 1 + product.image.length) %
                    product.image.length;

                  selectImage(product.image[previous]);
                }}
                className="hidden h-10 w-10 shrink-0 items-center
                justify-center rounded-full bg-[#dce8f7]
                text-[#102b4c] transition hover:bg-[#012463]
                hover:text-white lg:flex"
              >
                <ArrowRight size={20} className="rotate-180" />
              </button>
            )}

            {/* Next Button - Mobile */}

            {product.image.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() => {
                  const current = product.image.findIndex(
                    (img) => img.src === activeImage.src
                  );

                  selectImage(
                    product.image[
                      (current + 1) % product.image.length
                    ]
                  );
                }}
                className="flex h-8 w-8 shrink-0 items-center
                justify-center rounded-full bg-[#dce8f7]
                text-[#102b4c] transition hover:bg-[#012463]
                hover:text-white lg:hidden"
              >
                <ArrowRight size={17} />
              </button>
            )}
          </div>

          {/* MAIN PRODUCT IMAGE */}

          <div
            ref={imageFrameRef}
            className="relative order-1 aspect-square w-full min-w-0
            overflow-hidden rounded-[16px] bg-[#edf4fb]
            sm:aspect-auto sm:h-[430px] sm:rounded-[22px]
            lg:order-2 lg:aspect-auto lg:h-full lg:w-auto lg:flex-1"
            onMouseMove={handleMove}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover)").matches) {
                setZoom(true);
              }
            }}
            onMouseLeave={() => setZoom(false)}
          >
            <Image
              fill
              src={activeImage.src}
              alt={activeImage.alt || product.name}
              sizes="(max-width: 1023px) 100vw, 60vw"
              className="object-contain p-4 transition-transform
              duration-300 sm:p-5 lg:p-8"
              style={{
                transformOrigin: origin,
                transform: zoom ? "scale(1.35)" : "scale(1)",
              }}
            />

            {/* Image Counter - Mobile */}

            {product.image.length > 1 && (
              <div
                className="absolute bottom-3 right-3 rounded-full
                bg-white/90 px-3 py-1 text-xs font-medium
                text-[#102b4c] shadow-sm backdrop-blur-sm lg:hidden"
              >
                {product.image.findIndex(
                  (img) => img.src === activeImage.src
                ) + 1}

                {" / "}

                {product.image.length}
              </div>
            )}
          </div>

          {/* Next Button - Desktop */}

          {product.image.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={() => {
                const current = product.image.findIndex(
                  (img) => img.src === activeImage.src
                );

                selectImage(
                  product.image[
                    (current + 1) % product.image.length
                  ]
                );
              }}
              className="absolute bottom-8 right-8 hidden h-10 w-10
              items-center justify-center rounded-full
              bg-[#dce8f7] text-[#102b4c] transition
              hover:bg-[#012463] hover:text-white lg:flex"
            >
              <ArrowRight size={20} />
            </button>
          )}
        </div>

        {/* PRODUCT INFORMATION NOTE */}

        <div
          className="mt-3 flex items-start gap-2.5 rounded-xl
          border border-blue-100 bg-white px-3 py-3
          text-xs leading-relaxed text-slate-600 shadow-sm
          sm:mt-4 sm:gap-3 sm:px-4 sm:text-sm sm:leading-6"
        >
          <Info
            size={20}
            className="mt-0.5 shrink-0 text-[#F58220]"
            aria-hidden="true"
          />

          <p>
            Actual ratings, dimensions, voltage, frequency, speed,
            and output power depend on the selected motor model.
          </p>
        </div>
      </div>

      {/* =========================================
          RIGHT SIDE - SPECIFICATIONS (40%)
      ========================================= */}

      <div
        data-gsap="spec-panel"
        className="min-w-0 overflow-hidden rounded-[20px]
        border border-[#dce6f2] bg-white
        shadow-[0_12px_35px_rgba(16,43,76,0.10)]
        sm:rounded-[24px]"
      >

        {/* SPECIFICATION HEADER */}

        <div
          className="relative flex items-center gap-3 overflow-hidden
          bg-gradient-to-br from-[#012463] via-[#103f85] to-[#1d63bd]
          px-4 py-5 sm:px-5"
        >

          {/* Background Decorative Shapes */}

          <div
            className="pointer-events-none absolute -right-12
            -top-20 h-52 w-52 rounded-full
            border-[25px] border-white/5"
          />

          <div
            className="pointer-events-none absolute -bottom-20
            right-10 h-40 w-40 rounded-full border border-white/10"
          />

          <div
            className="pointer-events-none absolute -bottom-24
            -right-10 h-44 w-44 rounded-full bg-white/5"
          />

          {/* Header Icon */}

          <span
            data-gsap="spec-icon"
            className="relative flex h-11 w-11 shrink-0
            items-center justify-center rounded-xl
            bg-[#F58220] text-white
            shadow-[0_4px_15px_rgba(245,130,32,0.25)]
            sm:h-12 sm:w-12"
          >
            <Cog size={25} />
          </span>

          {/* Header Content */}

          <div className="relative min-w-0">
            <h2
              className="text-lg font-bold leading-tight
              text-white xl:text-[23px]"
            >
              <span
                data-gsap="spec-heading"
                className="inline-block"
              >
                Product Specifications
              </span>
            </h2>

            <p className="mt-1 text-[11px] leading-relaxed text-blue-100 sm:text-xs">
              <span
                data-gsap="spec-heading"
                className="inline-block"
              >
                Technical details and performance specifications.
              </span>
            </p>
          </div>
        </div>

        {/* =========================================
            SPECIFICATION TABLE
        ========================================= */}

        <div className="space-y-1 bg-[#f8fafd] p-2.5 sm:p-3">

          {product.specs?.map((spec, index) => (
            <div
              key={index}
              data-gsap="spec-row"
              className={`group flex min-w-0 items-start gap-2 rounded-lg border
                px-2.5 py-2.5 transition-all duration-300
                sm:gap-3 sm:px-3
                hover:border-[#b6cce6] hover:bg-[#e0edfc]
                ${
                  index % 2 === 0
                    ? "border-[#e1eaf5] bg-[#eaf2fb]"
                    : "border-transparent bg-white"
                }`}
            >

              {/* Specification Label */}

              <div className="flex min-w-0 flex-[0.85] items-start gap-2">

                {/* Orange Indicator */}

                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0
                  rounded-full bg-[#F58220]
                  transition-transform duration-300
                  group-hover:scale-125"
                />

                <span
                  className="min-w-0 break-words text-left
                  text-[12px] font-bold leading-5
                  text-[#102b4c] xl:text-[13px]"
                >
                  {spec.label}
                </span>
              </div>

              {/* Specification Value */}

              <div
                className="flex min-w-0 flex-[1.15] items-start
                border-l border-[#cddced] pl-2.5 sm:pl-3"
              >
                <span
                  className="block min-w-0 break-words text-left
                  text-[12px] font-medium leading-5
                  text-[#405570] xl:text-[13px]"
                >
                  {spec.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================
            ACTION BUTTONS
        ========================================= */}

        <div className="border-t border-[#dce6f2] bg-white p-3 sm:p-4">

          <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 xl:grid-cols-3">

            {/* REQUEST QUOTE BUTTON */}

            <button
              type="button"
              onClick={openQuoteForm}
              className="group flex min-h-[46px]
              min-[400px]:col-span-2
              items-center justify-center gap-1.5 rounded-lg
              bg-[#012463] px-2 text-[12px] font-bold
              text-white transition-all duration-300
              hover:bg-[#1d63bd]
              active:scale-[0.98] xl:col-span-1"
            >
              Request Quote

              <ArrowRight
                size={15}
                className="shrink-0 transition-transform
                duration-300 group-hover:translate-x-1"
              />
            </button>

            {/* WHATSAPP BUTTON */}

            <a
              href={`https://wa.me/919873933882?text=${encodeURIComponent(
                `Hello, I'm interested in ${product.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center
              justify-center gap-1.5 rounded-lg bg-[#25D366]
              px-2 text-[12px] font-bold text-white
              transition-all duration-300
              hover:bg-[#1db954] active:scale-[0.98]"
            >
              <Phone size={15} className="shrink-0" />

              WhatsApp
            </a>

            {/* CATALOGUE BUTTON */}

            <a
              href="/catalogue.pdf"
              download
              className="flex min-h-[46px] items-center
              justify-center gap-1.5 rounded-lg
              border border-[#012463] bg-white
              px-2 text-[12px] font-bold text-[#012463]
              transition-all duration-300
              hover:bg-[#012463] hover:text-white
              active:scale-[0.98]"
            >
              <Download size={15} className="shrink-0" />

              Catalogue
            </a>

          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* ================= PRODUCT OVERVIEW ================= */}

      {/* ================= PRODUCT OVERVIEW + STICKY ENQUIRY ================= */}


      <section className="relative bg-[#f7f9fc] py-6 lg:py-12">

        <div className="mx-auto w-full max-w-[1450px] px-4 sm:px-8 lg:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">

            {/* ================= LEFT CONTENT ================= */}

            <div className="lg:col-span-8 min-w-0">

              {/* Heading */}
              <div className="mb-7">

                <div className="flex items-center gap-3 mb-3">
                  <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />

                  <span className="text-sm font-bold uppercase tracking-[3px] text-[#F58220]">
                    Product Details
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-[#062B57]">
                  Product Overview
                </h2>

                <div className="mt-4 h-1 w-16 rounded-full bg-[#012463]" />

              </div>


              {/* Description Content */}
              <div
                data-gsap="description"
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-9 shadow-sm"
              >

                <div className="space-y-6">

                  {Array.isArray(product.description) ? (

                    product.description.map((block, i) => {

                      if (block.type === "h2")
                        return (
                          <h3
                            key={i}
                            data-gsap="description-item"
                            className="text-xl sm:text-2xl font-bold leading-snug text-[#062B57] pt-2"
                          >
                            {block.text}
                          </h3>
                        );

                      if (block.type === "p")
                        return (
                          <p
                            key={i}
                            data-gsap="description-item"
                            className="text-[15px] sm:text-base leading-7 sm:leading-8 text-slate-600"
                            dangerouslySetInnerHTML={{
                              __html: block.text,
                            }}
                          />
                        );

                      if (block.type === "ul")
                        return (
                          <ul key={i} className="space-y-3">

                            {block.items.map((item, j) => (

                              <li
                                key={j}
                                data-gsap="description-item"
                                className="flex items-start gap-3"
                              >

                                <CheckCircle2
                                  size={20}
                                  className="mt-1 shrink-0 text-[#F58220]"
                                />

                                <span
                                  className="min-w-0 break-words text-[15px] leading-7 text-slate-600 sm:text-base"
                                  dangerouslySetInnerHTML={{
                                    __html: item,
                                  }}
                                />

                              </li>

                            ))}

                          </ul>
                        );

                      if (block.type === "section")
                        return (
                          <section key={i} className="space-y-3 pt-2">
                            <h3
                              data-gsap="description-item"
                              className="text-xl sm:text-2xl font-bold leading-snug text-[#062B57]"
                            >
                              {block.title}
                            </h3>
                            {block.items?.map((item, j) =>
                              item.type === "p" ? (
                                <p
                                  key={j}
                                  data-gsap="description-item"
                                  className="text-[15px] sm:text-base leading-7 sm:leading-8 text-slate-600"
                                  dangerouslySetInnerHTML={{ __html: item.text }}
                                />
                              ) : null
                            )}
                          </section>
                        );

                      return null;

                    })

                  ) : (

                    <p
                      data-gsap="description-item"
                      className="text-[15px] sm:text-base leading-7 sm:leading-8 text-slate-600"
                      dangerouslySetInnerHTML={{
                        __html: product.description,
                      }}
                    />

                  )}

                </div>

              </div>

            </div>


            {/* ================= RIGHT INQUIRY FORM ================= */}

            <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-24">

              <div
                data-gsap="reveal"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,45,80,0.10)]"
              >

                {/* Form Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-[#073d87] to-[#0758b8] px-4 py-5 sm:px-6 sm:py-6">

                  <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full border-[18px] border-white/10" />

                  <div className="relative">

                    <span className="text-xs font-semibold uppercase tracking-[2px] text-orange-300">
                      Get In Touch
                    </span>

                    <h3 className="mt-2 text-2xl sm:text-[27px] font-extrabold text-white">
                      Quick Inquiry
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-blue-100">
                      Looking for pricing or technical assistance? Share your
                      requirements and our team will contact you shortly.
                    </p>

                  </div>

                </div>


                {/* Form Fields */}
                <form
                  onSubmit={handleFormSubmit}
                  className="min-w-0 space-y-4 p-4 sm:p-6"
                >
                  {formError && (
                    <p role="alert" className="text-sm text-red-600">
                      {formError}
                    </p>
                  )}
                  {formSuccess && (
                    <p role="status" className="text-sm text-green-700">
                      Your inquiry has been submitted successfully.
                    </p>
                  )}

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleFormChange}
                    autoComplete="name"
                    required
                    className="w-full h-[50px] rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-[#0752b5] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleFormChange}
                    autoComplete="email"
                    required
                    className="w-full h-[50px] rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-[#0752b5] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    maxLength={10}
                    minLength={10}
                    pattern="[0-9]{10}"
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={handleFormChange}
                    autoComplete="tel"
                    required
                    className="w-full h-[50px] rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-[#0752b5] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <input
                    type="text"
                    value={product.name}
                    readOnly
                    className="w-full h-[50px] rounded-lg border border-slate-200 bg-slate-100 px-4 text-sm font-medium text-slate-600 outline-none"
                  />

                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us your requirement..."
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#0752b5] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="group flex h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-[#F58220] text-base font-bold text-white transition-all duration-300 hover:bg-[#0752b5] hover:shadow-lg"
                  >
                    {formLoading ? "Sending..." : "Send Inquiry"}

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                </form>


                {/* Contact Footer */}
                <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <Phone className="text-[#0752b5]" size={20} />
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-medium text-slate-500">
                        Need Immediate Help?
                      </p>

                      <a
                        href="tel:+919873933882"
                        className="text-base font-bold text-[#062B57] transition hover:text-[#F58220]"
                      >
                        +91 9873933882
                      </a>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
      <CTASection />









      {/* ================= RELATED PRODUCTS ================= */}

      <RelatedProducts
        product={product}
        allProducts={allProducts}
      />

    </div>

  );

}