import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Start Your Food Business Legally with Swipesind",
  description:
    "Launch and scale your food business with Swipesind. Get FSSAI license registration, Swiggy & Zomato onboarding, and GST registration with expert consultants.",
};

const services = [
  {
    title: "FSSAI License & Renewal",
    description:
      "Get Basic, State, or Central FSSAI licenses issued fast with compliant documentation.",
    cta: "Apply for FSSAI License",
    href: "/services#fssai",
  },
  {
    title: "Swiggy Partner Onboarding",
    description:
      "Complete your Swiggy restaurant or cloud kitchen onboarding without delays or rejections.",
    cta: "Start Swiggy Onboarding",
    href: "/services#swiggy",
  },
  {
    title: "Zomato Partner Registration",
    description:
      "Register your food brand on Zomato with end-to-end paperwork support and compliance checks.",
    cta: "Start Zomato Onboarding",
    href: "/services#zomato",
  },
];

const whyChoose = [
  {
    title: "Quick Process",
    description:
      "Streamlined documentation, proactive follow-ups, and predictable timelines to launch faster.",
  },
  {
    title: "Expert Support",
    description:
      "Dedicated consultants with 7+ years of experience in food business licensing and compliance.",
  },
  {
    title: "100% Legal Compliance",
    description:
      "Every application is vetted by legal specialists to meet FSSAI and marketplace standards.",
  },
  {
    title: "Pan-India Coverage",
    description:
      "Serving food businesses, cloud kitchens, and franchises in every major Indian city.",
  },
];

const testimonials = [
  {
    quote:
      "Swipesind handled our FSSAI and Swiggy onboarding with zero follow-ups needed. We went live in 12 days.",
    name: "Ritika Sharma",
    role: "Founder, SpiceCraft Cloud Kitchen",
  },
  {
    quote:
      "They understand the paperwork maze better than anyone. The team feels like an extension of our business.",
    name: "Anand Verma",
    role: "Owner, StreetBite Foods",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does FSSAI license approval take with Swipesind?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Basic FSSAI licenses are typically approved within 7 working days, while State and Central licenses may take 15–30 days depending on inspections. Swipesind fast-tracks documentation and follow-ups to minimize delays.",
      },
    },
    {
      "@type": "Question",
      name: "Can Swipesind help if my Swiggy onboarding was rejected?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our consultants audit your previous submission, fix documentation gaps, and reapply with compliant paperwork so your Swiggy onboarding is approved quickly.",
      },
    },
    {
      "@type": "Question",
      name: "Do you support businesses outside metro cities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Swipesind works with food businesses across India through digital onboarding, virtual consultations, and courier-based document handling.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand">
            Trusted by 480+ food brands across India
          </div>
          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Start Your Food Business Legally with Swipesind.
            </h1>
            <p className="text-lg text-slate-600 md:text-xl">
              FSSAI License, Swiggy & Zomato Onboarding — All in One Place.
              Swipesind gives you expert guidance, quick processing, and
              compliant documentation so you can focus on building a beloved
              food brand.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/services#fssai"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-[#0042a1]"
            >
              Apply for FSSAI License
            </Link>
            <Link
              href="/services#marketplaces"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-brand transition hover:border-brand hover:text-brand"
            >
              Get Onboard Now
            </Link>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            <div>
              <span className="text-3xl font-semibold text-slate-900">7+</span>{" "}
              years of compliance expertise
            </div>
            <div>
              <span className="text-3xl font-semibold text-slate-900">98%</span>{" "}
              approval rate on first submission
            </div>
            <div>
              <span className="text-3xl font-semibold text-slate-900">24hr</span>{" "}
              documentation kickoff after signup
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand/15 via-transparent to-brand/10 blur-3xl" />
          <div className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Compliance Snapshot
                </h2>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                  Live Dashboard
                </span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    FSSAI Applications
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-brand">124</p>
                  <p className="text-xs text-slate-500">submitted this month</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Marketplace Approvals
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-brand">92%</p>
                  <p className="text-xs text-slate-500">approved on first try</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Turnaround Time
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-brand">12</p>
                  <p className="text-xs text-slate-500">avg. days to go live</p>
                </div>
              </div>
              <div className="rounded-2xl bg-brand-light p-4 text-sm text-slate-600">
                “Generate professional SEO content and metadata using a
                conversational but authoritative tone that appeals to startup
                founders and food business owners. Make it emotionally engaging
                and conversion-focused.”
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-10 md:mt-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Everything you need to launch legally
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Swipesind gives you end-to-end support for licensing, registration,
              and marketplace onboarding so you can scale with confidence.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            Explore All Services
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src="/icons/legal-shield.svg"
                width={56}
                height={56}
                alt={`${service.title} icon`}
                className="mb-4"
              />
              <h3 className="text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:underline"
              >
                {service.cta}
                <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-12 rounded-3xl bg-slate-50 px-6 py-12 md:mt-20 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Why Choose Us</h2>
          <p className="text-slate-600">
            We have simplified compliance for food entrepreneurs starting from a
            single delivery kitchen to multi-city brands. Our processes are built
            for speed, accuracy, and complete transparency.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {whyChoose.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Success Stories
          </h3>
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-brand/10 bg-white p-6 shadow-brand/10"
              >
                <p className="text-sm italic text-slate-600">
                  “{testimonial.quote}”
                </p>
                <p className="mt-4 text-sm font-semibold text-slate-900">
                  {testimonial.name}
                </p>
                <p className="text-xs text-slate-500">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 md:mt-20">
        <div className="rounded-3xl bg-brand text-white">
          <div className="grid gap-8 px-8 py-10 md:grid-cols-[1.2fr_0.8fr] md:px-12 md:py-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold md:text-4xl">
                Launch your food brand with zero compliance stress.
              </h2>
              <p className="text-sm md:text-base text-white/80">
                Our consultants review every document, represent you during
                inspections, and stay on top of notifications so you stay compliant
                year-round.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:-translate-y-0.5"
                >
                  Book a Free Consultation
                </Link>
                <Link
                  href="https://wa.me/919876543210"
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Chat on WhatsApp
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white/70">
                Quick Contact
              </h3>
              <p className="mt-4 text-sm text-white/80">
                +91-9876543210
                <br />
                hello@swipesind.com
              </p>
              <p className="mt-4 text-xs uppercase tracking-wide text-white/60">
                OFFICE HOURS
              </p>
              <p className="text-sm text-white/80">Mon-Sat • 9:30 AM – 7:00 PM</p>
              <p className="mt-4 text-xs uppercase tracking-wide text-white/60">
                ADDRESS
              </p>
              <p className="text-sm text-white/80">
                43 Startup Street, Indiranagar,
                <br />
                Bengaluru, Karnataka 560038
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
