import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FSSAI, Swiggy & Zomato Onboarding Services",
  description:
    "Get expert support for FSSAI license registration, Swiggy and Zomato onboarding, and GST registration. Swipesind handles paperwork, follow-ups, and compliance.",
};

const services = [
  {
    id: "fssai",
    title: "FSSAI License & Renewal",
    summary:
      "Complete documentation, filing, and inspection coordination for food businesses across India.",
    details: [
      "Basic, State, and Central FSSAI license applications",
      "License renewal with reminder workflows",
      "HACCP, FoSTaC, and hygiene documentation guidance",
      "Site inspection preparation and on-ground liaison",
    ],
    cta: "Apply Now",
  },
  {
    id: "swiggy",
    title: "Swiggy Partner Onboarding",
    summary:
      "Accelerate your Swiggy Go-Live with compliant paperwork and proactive support from our marketplace desk.",
    details: [
      "Eligibility assessment and brand readiness checklist",
      "Menu, packaging, and imagery compliance review",
      "DSA coordination and onboarding follow-ups",
      "Support for multiple outlets and virtual brands",
    ],
    cta: "Start Onboarding",
  },
  {
    id: "zomato",
    title: "Zomato Partner Registration",
    summary:
      "Launch on Zomato with verified documents, optimized menu listings, and SLA-driven timelines.",
    details: [
      "Zomato dashboard creation and KYC completion",
      "Menu engineering and rating optimization playbook",
      "GST, FSSAI, and bank proof validation",
      "Renewal assistance for existing Zomato partners",
    ],
    cta: "Register Today",
  },
  {
    id: "gst",
    title: "GST & Business Registration",
    summary:
      "Set up your legal entity and tax framework for national expansion with dedicated CA partners.",
    details: [
      "GST registration and monthly filings",
      "LLP, Pvt Ltd, and partnership formations",
      "Trademark filing and brand protection advisory",
      "Food business onboarding kits for investors",
    ],
    cta: "Talk to an Expert",
  },
];

const faqs = [
  {
    question: "What documents are required for an FSSAI application?",
    answer:
      "Key documents include identity proof, address proof, food safety management plan, kitchen layout, NOC from the owner, and for State/Central licenses, additional turnover declarations and lab reports. We provide a tailored checklist for your business model.",
  },
  {
    question: "Can you help us onboard on both Swiggy and Zomato together?",
    answer:
      "Yes. Most brands onboard on both marketplaces simultaneously. Our consultants synchronize documentation, menu structures, and go-live timelines so you can launch across platforms with consistent branding.",
  },
  {
    question: "Do you handle annual compliance after registration?",
    answer:
      "We offer annual compliance retainers that include license renewals, Form C submissions, GST filings, and audit support. This ensures your business stays compliant even as you scale or add new verticals.",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand">
          Services
        </span>
        <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
          Done-for-you compliance and onboarding for every food business stage.
        </h1>
        <p className="max-w-3xl text-lg text-slate-600">
          Swipesind combines legal expertise with marketplace know-how to file
          accurate applications, resolve queries, and get your brand live without
          delays. Choose a service or connect with our consultants for a custom
          rollout plan.
        </p>
      </section>

      <section className="space-y-10">
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="grid gap-6 rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm md:grid-cols-[1.1fr_0.9fr] md:px-10"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-slate-900">
                {service.title}
              </h2>
              <p className="text-sm text-slate-600">{service.summary}</p>
              <Link
                href={`/contact?service=${service.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0042a1]"
              >
                {service.cta}
                <span aria-hidden>→</span>
              </Link>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {service.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand/10 text-brand">
                    ✓
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section
        id="marketplaces"
        className="rounded-3xl bg-slate-50 px-8 py-10 md:px-12 md:py-12"
      >
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-slate-900">
              Marketplace go-live support
            </h2>
            <p className="text-sm text-slate-600">
              Optimize your Swiggy and Zomato presence with our partner success
              desk. We manage listings, menu hygiene, onboarding SLAs, and launch
              campaigns so you start receiving orders from day one.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Onboarding SLA
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">14 days</p>
              <p className="text-xs text-slate-500">Average time to go live</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Listings Optimized
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">600+</p>
              <p className="text-xs text-slate-500">Menus enhanced for conversion</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-3xl border border-slate-200 bg-white p-6"
            >
              <summary className="cursor-pointer text-lg font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-slate-600 group-open:animate-fadeIn">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-brand text-white px-8 py-10 md:px-12 md:py-12">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Need a custom plan for your franchise or cloud kitchen network?
            </h2>
            <p className="text-white/80">
              Our senior consultants design compliance roadmaps for multi-city
              launches, investment decks, and SOP manuals. Let us know your scale
              goals and we will co-create the right structure.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:-translate-y-0.5"
            >
              Request a Strategy Call
            </Link>
            <Link
              href="https://wa.me/919876543210"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              WhatsApp Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
