
"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import {
  Headset,
  ShieldCheck,
  Leaf,
  Settings,
  Layers3,
  User,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function FeaturedProductsSection() {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const payload = {
        platform:
          window.location.hostname + window.location.pathname ||
          "AD Motoronics Featured Products Form",
        platformEmail: "admotoronic@gmail.com",
        name: formData.name,
        phone: formData.phone,
        email: formData.email || "N/A",
        place: "N/A",
        product: "N/A",
        message: formData.message || "N/A",
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (data?.success) {
        setFormData(initialFormData);
        setSuccess(true);
      } else {
        setError(data?.message || "Submission failed. Please try again.");
      }
    } catch (submitError) {
      console.error("Featured products form submission error:", submitError);
      setError(
        submitError?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      title: "Reliable",
      subtitle: "Performance",
      icon: ShieldCheck,
    },
    {
      title: "Energy",
      subtitle: "Efficient",
      icon: Leaf,
    },
    {
      title: "High",
      subtitle: "Durability",
      icon: Settings,
    },
    {
      title: "Wide",
      subtitle: "Applications",
      icon: Layers3,
    },
  ];

  const inputClass =
    "w-full h-[48px] rounded-xl border border-gray-200 bg-white/80 pl-12 pr-4 text-[14px] text-[#172b45] placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-[#0751b5] focus:ring-4 focus:ring-blue-100";

  return (
    <section className="relative isolate overflow-hidden bg-[#f4f8fc] py-10 lg:py-12">

      {/* Background Decorations */}
      <div className="absolute -top-40 right-[-100px] h-[430px] w-[430px] rounded-full border border-[#dce9f5] pointer-events-none" />

      <div className="absolute top-8 right-10 text-[#d7e6f3] opacity-70 pointer-events-none">
        <Settings size={150} strokeWidth={0.7} />
      </div>

     

      {/* Bottom Blue Background */}
      <div className="absolute bottom-0 left-0 h-[155px] w-full bg-[#012463] -z-10" />

      <div className="relative mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-7">

            {/* Section Label */}
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[5px] w-12 rounded-full bg-[#f7941d]" />
              <span className="text-sm sm:text-base font-bold uppercase tracking-[1.5px] text-[#ef8714]">
                Featured Products
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[850px] text-[32px] sm:text-[38px] xl:text-[42px] leading-[1.1] font-extrabold tracking-[-1.5px] text-[#102b4c]">
              Reliable Industrial Motor Solutions

              <span className="relative block mt-1 text-[#012463] w-fit">
                Industrial Excellence

                <span className="absolute -bottom-3 left-[45%] w-[160px] h-[7px] rounded-[100%] border-t-[5px] border-[#f7941d] rotate-[-2deg]" />
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[850px] text-[15px] sm:text-[16px] leading-[1.55] text-[#596575]">
              As a trusted{" "}
              <strong className="font-bold text-[#273d56]">
                Electric Motor Manufacturer, AD Motoronics
              </strong>{" "}
              offer high-performance electric motors engineered for reliability,
              energy efficiency, durability, and consistent operation across a
              wide range of industrial applications.
            </p>

            {/* Features */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="group flex items-center gap-2 sm:gap-3 border-r border-[#dce3eb] last:border-none pr-2"
                  >
                    <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_5px_15px_rgba(15,45,80,0.10)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                      <Icon
                        size={30}
                        strokeWidth={1.7}
                        className="text-[#ef901d] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[13px] sm:text-[14px] leading-5 font-medium text-[#293c53]">
                        {feature.title}
                      </p>
                      <p className="text-[13px] sm:text-[14px] leading-5 font-bold text-[#102b4c]">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Product Image */}
            <div className="relative mt-8 sm:mt-9 pr-3 pb-3">

              {/* Orange Back Border */}
              <div
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-[35px] bg-[#f7941d]"
                style={{
                  clipPath:
                    "polygon(0 0, 96% 0, 100% 16%, 100% 75%, 92% 100%, 0 100%)",
                }}
              />

              {/* Image Container */}
              <div
                className="relative h-[240px] sm:h-[290px] xl:h-[310px] w-full overflow-hidden rounded-[32px] border-[5px] border-white bg-[#e5e9ed]"
                style={{
                  clipPath:
                    "polygon(0 0, 96% 0, 100% 16%, 100% 75%, 92% 100%, 0 100%)",
                }}
              >
                <Image
                  src="/b.webp"
                  alt="Industrial electric motors for manufacturing applications"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Image Shadow */}
              <div className="absolute -bottom-3 left-10 right-10 h-5 rounded-full bg-[#062e59]/30 blur-xl -z-10" />

            </div>

          </div>

          {/* RIGHT INQUIRY FORM */}
          <div className="lg:col-span-5 relative z-10">

            <div className="relative mx-auto max-w-[540px] lg:max-w-none">

              {/* Orange Corner Accent */}
              <div className="absolute -top-2 right-0 h-16 w-28 rounded-tr-[30px] bg-[#f7941d]" />

              {/* Form Card */}
              <div className="relative rounded-[30px] border border-white bg-white/95 p-5 sm:p-6 xl:p-7 shadow-[0_20px_55px_rgba(18,47,78,0.13)] backdrop-blur-md">

                {/* Form Heading */}
                <div className="flex items-center gap-4">

                  <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#fff2e2]">
                    <Headset
                      size={40}
                      strokeWidth={1.6}
                      className="text-[#e88a21]"
                    />
                  </div>

                  <div>
                    <h3 className="text-[26px] sm:text-[30px] xl:text-[32px] leading-[1.15] font-extrabold tracking-tight text-[#102b4c]">
                      Request A
                      <span className="block text-[#012463]">
                        Free Consultation
                      </span>
                    </h3>

                    <div className="mt-2 h-[5px] w-[70px] rounded-full bg-[#f7941d]" />
                  </div>

                </div>

                {/* Description */}
                <p className="mt-5 text-[14px] sm:text-[15px] leading-[1.6] text-[#606773]">
                  Looking for the right industrial solution? Fill out the form
                  and our experts will contact you shortly.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">

                  {error && (
                    <p role="alert" className="text-sm text-red-600">
                      {error}
                    </p>
                  )}
                  {success && (
                    <p role="status" className="text-sm text-green-700">
                      Your inquiry has been submitted successfully.
                    </p>
                  )}

                  {/* Name */}
                  <div className="relative">
                    <User
                      size={21}
                      strokeWidth={1.8}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#293d51]"
                    />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <Mail
                      size={21}
                      strokeWidth={1.8}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#293d51]"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      className={inputClass}
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <Phone
                      size={21}
                      strokeWidth={1.8}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#293d51]"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      maxLength={10}
                minLength={10}
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      className={inputClass}
                    />
                  </div>

                  {/* Requirement */}
                  <div className="relative">
                    <MessageSquare
                      size={21}
                      strokeWidth={1.8}
                      className="absolute left-4 top-4 text-[#293d51]"
                    />
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us your requirement..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white/80 py-3 pl-12 pr-4 text-[14px] h-[90px] text-[#172b45] placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-[#0751b5] focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative flex h-[54px] w-full items-center justify-center gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#012463] to-[#082f85] text-white text-base font-bold shadow-[0_6px_0_#f7941d] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_9px_0_#f7941d] active:translate-y-1"
                  >
                    <span>{loading ? "Sending..." : "Send Inquiry"}</span>

                    <ArrowRight
                      size={23}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </button>

                </form>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
