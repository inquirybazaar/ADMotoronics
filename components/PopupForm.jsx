
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  X,
  User,
  Mail,
  Phone,
  Building2,
  Package,
  MessageSquare,
  ArrowRight,
  Zap,
  ShieldCheck,
  Settings,
} from "lucide-react";

import { categories } from "@/Data";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  place: "",
  category: "",
  message: "",
};

export default function PopupForm({ isOpen, onClose }) {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const bodyOverflow = document.body.style.overflow;
    const bodyOverflowX = document.body.style.overflowX;
    const documentOverflowX = document.documentElement.style.overflowX;

    document.body.style.overflow = "hidden";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.body.style.overflowX = bodyOverflowX;
      document.documentElement.style.overflowX = documentOverflowX;
    };
  }, [isOpen]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const selectedCategory = categories.find(
        (category) => String(category.id) === formData.category
      );
      const payload = {
        platform:
          window.location.hostname + window.location.pathname ||
          "AD Motoronics Popup Form",
        platformEmail: "admotoronic@gmail.com",
        name: formData.name,
        phone: formData.phone,
        email: formData.email || "N/A",
        place: formData.place || "N/A",
        product: selectedCategory?.name || formData.category || "N/A",
        message: formData.message || "N/A",
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (data?.success) {
        setFormData(initialFormData);
        setSuccess(true);

        window.setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 2000);
      } else {
        setError(data?.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      console.error("Quote form submission error:", err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const fieldStyle =
    "flex min-w-0 items-center gap-3 rounded-lg border border-[#b5bfce] bg-white px-3 transition focus-within:border-[#0755a5] focus-within:ring-2 focus-within:ring-blue-100";

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#071b34]/65 p-3 backdrop-blur-[6px] sm:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >

      {/* POPUP */}
      <div
     
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-dialog-title"
        className="relative my-auto flex w-full max-w-[850px] flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl md:flex-row"
      >

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-3 top-3 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102b4c] shadow-lg transition hover:rotate-90 hover:bg-[#f58213] hover:text-white"
        >
          <X size={22} />
        </button>

        {/* LEFT PANEL */}
     <div className="relative hidden w-full flex-col overflow-hidden bg-gradient-to-br from-[#f8faff] to-[#e7efff] px-6 pb-5 pt-7 md:flex md:w-[38%] md:px-7 md:pb-5 md:pt-9">

          {/* TOP BLUE SHAPE */}
          <div className="absolute -right-20 -top-24 h-[220px] w-[220px] rotate-12 rounded-[45%] bg-[#0755a5]" />

          {/* HEADING */}
          <div className="relative z-10">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#f58213]" />

              <span className="text-lg font-bold text-[#f58213]">
                Get in Touch
              </span>
            </div>

            <h2
              id="quote-dialog-title"
              className="max-w-[320px] text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#102b4c] sm:text-[32px]"
            >
              Request a
              <br />
              Free Consultation
            </h2>

            <p className="mt-3 max-w-[310px] text-[14px] leading-[1.6] text-[#344154]">
              Share your requirements and our experts will help you find
              the perfect motor solution.
            </p>

          </div>

          {/* PRODUCT IMAGE */}
          <div className="relative z-10 flex flex-1 items-center justify-center py-3 md:min-h-[225px]">

            <img
              src="/heroimg.png"
              alt="Industrial Electric Motor"
              className="h-auto max-h-[230px] w-full max-w-[290px] object-contain drop-shadow-xl"
            />

          </div>

          {/* LEFT SIDE FEATURES */}
          <div className="relative z-10 mt-auto">

            <div className="absolute -bottom-12 -left-10 -right-10 top-0 rounded-t-[45%] bg-[#073d77]" />

            <div className="relative grid grid-cols-3 gap-1 py-4 text-center text-white">

              <div className="flex flex-col items-center gap-2">
                <Zap size={25} strokeWidth={1.7} />
                <span className="text-[11px] font-semibold leading-tight sm:text-xs">
                  High
                  <br />
                  Efficiency
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 border-x border-white/40">
                <ShieldCheck size={25} strokeWidth={1.7} />
                <span className="text-[11px] font-semibold leading-tight sm:text-xs">
                  Reliable
                  <br />
                  Performance
                </span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <Settings size={25} strokeWidth={1.7} />
                <span className="text-[11px] font-semibold leading-tight sm:text-xs">
                  Industrial
                  <br />
                  Grade
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT PANEL - VERTICAL FORM */}
        <div className="relative flex w-full flex-col justify-center bg-[#fbfcff] px-5 py-6 sm:px-8 md:w-[62%] md:px-9 md:py-8">

          {/* DECORATIVE TOP SHAPE */}
          <div className="absolute -right-16 -top-20 h-36 w-36 rounded-full bg-[#0755a5]/[0.06]" />

          {/* FORM HEADING */}
          <div className="relative z-10 mb-4">

            <h3 className="text-[22px] font-extrabold text-[#102b4c]">
              Get a Free Quote
            </h3>

            <p className="mt-1 text-[13px] text-[#687589]">
              Fill in your details and our team will contact you.
            </p>

            {error && (
              <p role="alert" className="mt-2 text-sm text-red-600">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="mt-2 text-sm text-green-700">
                Your inquiry has been submitted successfully.
              </p>
            )}

          </div>

          <form
            onSubmit={handleSubmit}
            className="relative z-10 flex flex-col gap-3"
          >

            {/* NAME */}
            <div className={`${fieldStyle} h-[46px]`}>
              <User size={20} className="shrink-0 text-[#152e4d]" />

              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="h-full w-full bg-transparent text-sm text-[#152e4d] outline-none placeholder:text-[#667085]"
              />
            </div>

            {/* EMAIL */}
            <div className={`${fieldStyle} h-[46px]`}>
              <Mail size={20} className="shrink-0 text-[#152e4d]" />

              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="h-full w-full bg-transparent text-sm text-[#152e4d] outline-none placeholder:text-[#667085]"
              />
            </div>

            {/* PHONE */}
            <div className={`${fieldStyle} h-[46px]`}>
              <Phone size={20} className="shrink-0 text-[#152e4d]" />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number *"
                maxLength={10}
                minLength={10}
                value={formData.phone}
                onChange={handleChange}
                required
                autoComplete="tel"
                className="h-full w-full bg-transparent text-sm text-[#152e4d] outline-none placeholder:text-[#667085]"
              />
            </div>

            {/* COMPANY */}
            <div className={`${fieldStyle} h-[46px]`}>
              <Building2 size={20} className="shrink-0 text-[#152e4d]" />

              <input
                type="text"
                name="place"
                placeholder="Place *"
                value={formData.place}
                onChange={handleChange}
                required
                autoComplete="organization"
                className="h-full w-full bg-transparent text-sm text-[#152e4d] outline-none placeholder:text-[#667085]"
              />
            </div>

            {/* PRODUCT CATEGORY */}
            <div className={`${fieldStyle} h-[46px]`}>
              <Package size={20} className="shrink-0 text-[#152e4d]" />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                aria-label="Select product category"
                className="h-full w-full min-w-0 bg-transparent text-sm text-[#152e4d] outline-none"
              >
                <option value="">Select Product Category *</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* MESSAGE */}
            <div className="flex min-h-[85px] items-start gap-3 rounded-lg border border-[#b5bfce] bg-white px-3 py-3 transition focus-within:border-[#0755a5] focus-within:ring-2 focus-within:ring-blue-100">

              <MessageSquare
                size={20}
                className="mt-0.5 shrink-0 text-[#152e4d]"
              />

              <textarea
                name="message"
                placeholder="Your Requirement / Message *"
                value={formData.message}
                onChange={handleChange}
                required
                rows={2}
                className="w-full resize-y bg-transparent text-sm text-[#152e4d] outline-none placeholder:text-[#667085]"
              />

            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-1 flex h-[49px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#f58213] to-[#ed7200] px-4 text-base font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Submit Inquiry"}

              <ArrowRight
                size={23}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </button>

            <p className="text-center text-[11px] text-[#8791a2]">
              Our team will get back to you shortly.
            </p>

          </form>

        </div>

      </div>
    </div>
  );
}
