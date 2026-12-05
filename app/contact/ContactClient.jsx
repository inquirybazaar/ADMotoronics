"use client";

import { useState } from "react";
import axios from "axios";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { motion } from "framer-motion";
import { categories } from "@/Data";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [place, setplace] = useState("");
  const [requirement, setRequirement] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const selectedCategory = categories.find(
        (category) => String(category.id) === requirement
      );
      const payload = {
        platform: window.location.hostname + window.location.pathname,
        platformEmail: "manishkumarstudent87@gmail.com",
        name,
        phone,
        email: email || "N/A",
        place: place || "N/A",
        product: selectedCategory?.name || requirement || "N/A",
        message: message || "N/A",
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (data?.success) {
        setName("");
        setPhone("");
        setEmail("");
        setplace("");
        setRequirement("");
        setMessage("");
        setSuccess(true);
      } else {
        setError(data?.message || "Submission failed. Please try again.");
      }
    } catch (submitError) {
      console.error("Contact form submission error:", submitError);
      setError(
        submitError?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#172b45] outline-none transition placeholder:text-slate-400 focus:border-[#0751b5] focus:ring-4 focus:ring-blue-100";

  return (
    <main className="bg-[#f4f8fc]">
      <section
        style={{ backgroundImage: "url('/bghero.jpg')" }}
        className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-cover bg-center py-20 sm:min-h-[480px]"
      >
        <div className="absolute inset-0 bg-[#041C42]/80" />
        <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-orange-400/30" />
        <div className="absolute -right-12 -top-12 h-[280px] w-[280px] rounded-full border border-white/20" />

        <div className="relative mx-auto w-full max-w-[1450px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-6xl rounded-3xl border border-white/15 p-6 text-white shadow-[0_24px_70px_rgba(0,0,0,0.3)] backdrop-blur-md sm:p-10"
          >
            <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[2px] text-[#F58220]">
              <span className="h-[3px] w-10 rounded-full bg-[#F58220]" />
              We&apos;re here to help
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s power your next <span className="text-[#F58220]">project</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-blue-50 sm:text-lg">
              Talk to the AD Motoronics team about dependable electric motors,
              product specifications, and the right solution for your
              application.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-6 sm:py-12">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#012463]/[0.04] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-10"
          >
            <motion.p variants={reveal} className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[1.5px] text-[#ee8718]">
              <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />
              Get in touch
              <span className="h-[3px] w-9 rounded-full bg-[#F58220]" />
            </motion.p>
            <motion.h2 variants={reveal} className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102b4c] sm:text-4xl">
              Connect with a{" "}
              <span className="text-[#012463]">trusted motor partner</span>
            </motion.h2>
            <motion.p variants={reveal} className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
              From industrial electric and IE2 motors to brake, crane, and
              inverter-rated motors, we&apos;re ready to help you find the right
              fit.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 lg:grid-cols-3"
          >
            <motion.article variants={reveal} whileHover={{ y: -4 }} className="rounded-3xl bg-[#012463] p-6 text-white shadow-[0_18px_45px_rgba(16,43,76,0.16)] sm:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F58220]">
                <Phone size={27} />
              </div>
              <h3 className="text-2xl font-bold">Call our team</h3>
              <p className="mt-2 text-sm text-blue-100">
                Speak directly with our team for product and sales enquiries.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  {
                    name: "JK Seth",
                    numbers: [
                      ["+91-9810013496", "tel:+919810013496"],
                      ["+91-9810113436", "tel:+919810113436"],
                    ],
                  },
                  {
                    name: "Deepak Seth",
                    numbers: [
                      ["+91-9873933882", "tel:+919873933882"],
                      ["+91-7678654958", "tel:+917678654958"],
                    ],
                  },
                  {
                    name: "Ashmeet Bhatia",
                    numbers: [["+91-9953738992", "tel:+919953738992"]],
                  },
                ].map((contact) => (
                  <div
                    key={contact.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.07] p-4"
                  >
                    <h4 className="font-semibold">{contact.name}</h4>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {contact.numbers.map(([number, href]) => (
                        <a
                          key={href}
                          href={href}
                          className="text-sm text-blue-100 transition hover:text-white hover:underline"
                        >
                          {number}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article variants={reveal} whileHover={{ y: -4 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(16,43,76,0.08)] sm:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
                <Mail size={27} />
              </div>
              <h3 className="text-2xl font-bold text-[#102b4c]">Email us</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Send your questions or requirements and we&apos;ll be happy to
                assist.
              </p>
              <a
                href="mailto:jmdautomationsystems@gmail.com"
                className="mt-5 inline-block break-all font-bold text-[#012463] transition hover:text-[#F58220]"
              >
                jmdautomationsystems@gmail.com
              </a>
              <div className="mt-8 flex justify-center rounded-2xl bg-[#f4f8fc] p-5">
                <Image
                  height={100}
                  width={180}
                  src="/newlogo.png"
                  alt="JMD Automation Systems"
                  className="h-24 w-auto object-contain"
                />
              </div>
            </motion.article>

            <motion.article variants={reveal} whileHover={{ y: -4 }} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(16,43,76,0.08)] sm:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
                <MapPin size={27} />
              </div>
              <h3 className="text-2xl font-bold text-[#102b4c]">
                Visit our office
              </h3>
              <a
                href="https://insethsons.com/contact-us.html#map"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 leading-7 text-slate-600 transition hover:text-[#012463]"
              >
                M-145, Street Number 9, Block M,
                <br />
                Shastri Nagar, Delhi, 110052
              </a>
              <a
                href="https://www.google.com/maps?cid=1941438506194399848&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-[#012463] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0751b5]"
              >
                <MapPin size={16} />
                View on map
                <ArrowRight size={16} />
              </a>
              <div className="mt-auto border-t border-slate-100 pt-6">
                <h4 className="mb-4 text-sm font-bold text-[#102b4c]">
                  Follow us
                </h4>
                <div className="flex gap-3">
                  {[
                    [BsFacebook, "Facebook"],
                    [BsInstagram, "Instagram"],
                    [BsLinkedin, "LinkedIn"],
                    [BsTwitter, "Twitter"],
                  ].map(([Icon, label]) => (
                    <a
                      key={label}
                      href="/"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f8fc] text-[#012463] transition hover:bg-[#F58220] hover:text-white"
                    >
                      <Icon size={19} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8"
          >
            <motion.div variants={reveal} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(16,43,76,0.08)] sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[1.5px] text-[#ee8718]">
                Start a conversation
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#102b4c]">
                Send us your requirement
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Share a few details and our team will be in touch.
              </p>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full name"
                    aria-label="Full name"
                    className={inputClass}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    className={inputClass}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    autoComplete="address-level2"
                    placeholder="City"
                    aria-label="City"
                    className={inputClass}
                    value={place}
                    onChange={(e) => setplace(e.target.value)}
                  />
                  <select
                    required
                    aria-label="Select product"
                    className={`${inputClass} cursor-pointer`}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                  >
                    <option value="">Select product</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className={inputClass}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your requirement"
                  aria-label="Message"
                  className={`${inputClass} resize-y`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#F58220] px-6 py-3.5 font-bold text-white shadow-[0_5px_0_#012463] transition hover:-translate-y-0.5 hover:bg-[#e66e0d] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Submitting..." : "Submit inquiry"}
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
                {success && (
                  <p role="status" className="font-semibold text-green-700">
                    Your inquiry has been submitted successfully.
                  </p>
                )}
                {error && (
                  <p role="alert" className="font-semibold text-red-600">
                    {error}
                  </p>
                )}
              </form>
            </motion.div>

            <motion.div variants={reveal} className="flex min-h-[380px] overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(16,43,76,0.08)] lg:min-h-full">
              <iframe
                title="AD Motoronics office location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5473563420346!2d77.1724795!3d28.6732689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfe2677e6d40d%3A0x1af1600902fb7268!2sI%20N%20SETH%20SONS!5e0!3m2!1sen!2sin!4v1786947347982!5m2!1sen!2sin"
                loading="lazy"
                className="min-h-[380px] w-full rounded-[20px] lg:min-h-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
