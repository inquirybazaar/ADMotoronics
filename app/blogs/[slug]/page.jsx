import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { categories } from "@/Data";
import { getBlogBySlug } from "../blogData";

const relatedProducts = categories
  .flatMap((category) => category.products || [])
  .filter((product) => product.id && product.image?.[0]?.src)
  .slice(0, 3);

const topicGuidance = {
  "Buying Guide": {
    heading: "Start with the application",
    intro:
      "A good selection process begins with the driven equipment and its real operating conditions. Collecting these details first makes it easier to compare suitable options and discuss trade-offs with a motor specialist.",
    points: [
      "Describe the machine, driven load, and expected operating pattern.",
      "Confirm the required speed, power, mounting arrangement, and supply.",
      "Note the installation environment and any space constraints.",
    ],
  },
  "Energy & Efficiency": {
    heading: "Look at the complete motor system",
    intro:
      "Efficiency is best considered as part of the full application. Correct sizing, appropriate operating conditions, and regular attention to the driven equipment all contribute to how effectively a motor system performs.",
    points: [
      "Compare motor ratings and operating requirements before selection.",
      "Check that the motor is appropriate for the actual load and duty.",
      "Include maintenance and system conditions in efficiency reviews.",
    ],
  },
  "Motor Basics": {
    heading: "Understand the installation requirements",
    intro:
      "Motor terminology becomes more useful when connected to the equipment it serves. Use the existing installation, machine documentation, and nameplate details to confirm which configuration is required.",
    points: [
      "Record relevant nameplate and electrical supply information.",
      "Check how the motor mounts and connects to driven equipment.",
      "Review the operating environment and expected duty.",
    ],
  },
  "Product Guides": {
    heading: "Match product features to the job",
    intro:
      "Different motor configurations address different application needs. Focus on the operating purpose and installation requirements rather than choosing a product based on a single feature alone.",
    points: [
      "Identify the specific operating need the configuration should address.",
      "Verify compatibility with the connected machine and power supply.",
      "Ask for product documentation when comparing alternatives.",
    ],
  },
  Maintenance: {
    heading: "Make checks consistent and documented",
    intro:
      "A practical maintenance routine helps teams compare normal operating conditions with changes over time. Follow site procedures and the manufacturer's instructions, and refer qualified personnel to investigate concerns.",
    points: [
      "Record unusual noise, vibration, temperature, or visible changes.",
      "Keep motor ventilation and surrounding areas clear as appropriate.",
      "Document inspection findings and follow approved service procedures.",
    ],
  },
  "Industrial Applications": {
    heading: "Consider the full operating cycle",
    intro:
      "Industrial equipment can experience different loads and conditions throughout a working cycle. Understanding how the machine starts, runs, and stops helps create a clearer motor specification.",
    points: [
      "Describe the equipment's operating sequence and expected duty.",
      "Review load, speed, environment, and installation constraints.",
      "Confirm motor and driven-equipment requirements together.",
    ],
  },
};



export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) {
    return { title: "Article not found | AD Motoronics" };
  }

  return {
    title: `${article.title} | AD Motoronics`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) notFound();

  const guidance = topicGuidance[article.category] || topicGuidance["Motor Basics"];
  return (
    <main className="min-h-screen bg-[#f4f8fc]">
      <section className="relative overflow-hidden bg-[#041C42] pb-20 pt-10 text-white sm:pb-28 sm:pt-14">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-9 flex flex-wrap items-center gap-2 text-sm text-blue-100/70"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="transition hover:text-white">
              Blogs
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F58220]">{article.category}</span>
          </nav>

          <p className="inline-flex rounded-full border border-[#F58220]/30 bg-[#F58220]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#ffad62]">
            Demo article · {article.category}
          </p>
          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-blue-50/85 sm:text-lg">
            {article.excerpt}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-blue-100/75">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={17} className="text-[#F58220]" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={17} className="text-[#F58220]" />
              {article.readTime}
            </span>
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-10 grid max-w-7xl gap-8 px-5 pb-16 sm:px-8 lg:-mt-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
        <article className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(16,43,76,0.10)]">
          <div className="relative h-[260px] bg-[#dce8f4] sm:h-[390px] lg:h-[460px]">
            <Image
              src={article.image}
              alt={article.title}
              height={100}
              width={100}
              priority
              
              className="object-cover h-full w-full"
            />
          </div>
          <div className="p-6 sm:p-9 lg:p-12">
            <p className="border-l-4 border-[#F58220] bg-[#f7faff] px-5 py-4 text-lg font-medium leading-8 text-[#102b4c]">
              {article.excerpt}
            </p>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Choosing and using electric motors is easier when the needs of
                the complete machine are understood. This guide introduces the
                main considerations around{" "}
                <strong className="font-semibold text-[#102b4c]">
                  {article.title.toLowerCase().replace(/[?.]$/, "")}
                </strong>{" "}
                and offers a practical starting point for your next discussion.
              </p>
              <p>
                Every installation is different. Treat the points below as a
                planning checklist, then confirm the final requirements against
                equipment documentation and advice from a qualified motor
                professional.
              </p>
            </div>

            <section className="mt-10 border-t border-slate-100 pt-8">
              <h2 className="text-2xl font-extrabold text-[#102b4c] sm:text-3xl">
                {guidance.heading}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">{guidance.intro}</p>
              <ul className="mt-5 space-y-3">
                {guidance.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-slate-600"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F58220]" />
                    <span className="leading-7">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 rounded-2xl bg-[#012463] p-6 text-white sm:p-8">
              <h2 className="text-xl font-bold sm:text-2xl">
                Turn these insights into the right specification
              </h2>
              <p className="mt-3 leading-7 text-blue-100">
                Share your motor application and operating requirements with
                the AD Motoronics team for help exploring a suitable solution.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F58220] px-5 py-3 font-bold text-white transition hover:bg-[#e66e0d]"
              >
                Talk to our team
                <ArrowRight size={18} />
              </Link>
            </section>
          </div>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-29 lg:self-start">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(16,43,76,0.07)]">
            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#ee8718]">
              Explore our range
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-[#102b4c]">
              Related Products
            </h2>
            <div className="mt-5 space-y-4">
              {relatedProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-100 p-3 transition hover:border-[#F58220]/40 hover:bg-[#f7faff]"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f3f6fa]">
                    <Image
                      src={product.image[0].src}
                      alt={product.image[0].alt || product.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1 transition-transform group-hover:scale-105"
                    />
                  </div>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-5 text-[#102b4c] transition group-hover:text-[#0751b5]">
                      {product.name}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#012463]">
                      View product
                      <ArrowRight size={13} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#012463] hover:text-[#F58220]"
            >
              Browse all products
              <ArrowRight size={16} />
            </Link>
          </section>

          <section className="rounded-3xl bg-[#012463] p-6 text-white shadow-[0_12px_35px_rgba(16,43,76,0.12)]">
            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#F58220]">
              Need advice?
            </p>
            <h2 className="mt-2 text-xl font-extrabold">
              Find a motor for your application
            </h2>
            <p className="mt-3 text-sm leading-6 text-blue-100">
              Tell us what your equipment needs and our team can help you take
              the next step.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F58220] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#e66e0d]"
            >
              Contact AD Motoronics
              <ArrowRight size={16} />
            </Link>
          </section>
        </aside>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 font-bold text-[#012463] transition hover:text-[#F58220]"
        >
          <ArrowLeft size={18} />
          Back to all articles
        </Link>
      </div>
    </main>
  );
}
