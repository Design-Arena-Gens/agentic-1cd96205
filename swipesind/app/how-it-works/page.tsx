import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Swipesind Works",
  description:
    "Understand the Swipesind onboarding process: submit your details, consult with experts, finalize documentation, and receive your food business licenses on time.",
};

const steps = [
  {
    title: "Submit Your Details",
    description:
      "Share your business model, location, and documentation through our secure intake form. We map your requirements and compliance gaps within 24 hours.",
    timeline: "Day 0",
  },
  {
    title: "Expert Consultation",
    description:
      "Speak with a dedicated consultant who explains the licensing roadmap, clarifies regulatory queries, and sets clear timelines for every milestone.",
    timeline: "Day 1",
  },
  {
    title: "Documentation & Filing",
    description:
      "We draft declarations, prepare forms, coordinate inspections, and submit applications to FSSAI, Swiggy, Zomato, and GST portals without errors.",
    timeline: "Day 2-10",
  },
  {
    title: "License Delivered / Onboarding Done",
    description:
      "Receive digital licenses, onboarding credentials, and compliance kits along with reminders for renewals and monthly filings.",
    timeline: "Day 11-14",
  },
];

const benefits = [
  {
    title: "Single-window coordination",
    description:
      "A dedicated project manager keeps you updated through WhatsApp, email, and shared trackers.",
  },
  {
    title: "Marketplace insider playbooks",
    description:
      "Proven SOPs for Swiggy and Zomato launch campaigns, rating optimization, and upsell bundles.",
  },
  {
    title: "Compliance calendar",
    description:
      "Automated alerts for renewals, form submissions, and audits tailored to your entity type.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand">
          Process
        </span>
        <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
          Predictable steps. Transparent timelines. Zero compliance stress.
        </h1>
        <p className="max-w-3xl text-lg text-slate-600">
          Swipesind blends human expertise with collaborative tools so you know
          exactly what happens at every stage. Our structured process keeps your
          applications moving forward without chasing different departments.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="absolute -top-3 left-6 inline-flex h-10 items-center justify-center rounded-full bg-brand px-4 text-sm font-semibold text-white">
              Step {index + 1}
            </div>
            <div className="mt-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {step.timeline}
              </p>
              <h2 className="text-xl font-semibold text-slate-900">
                {step.title}
              </h2>
              <p className="text-sm text-slate-600">{step.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-slate-50 px-8 py-10 md:px-12 md:py-12">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-slate-900">
              Work with a compliance team that understands food brands.
            </h2>
            <p className="text-sm text-slate-600">
              Our consultants have managed filings for cloud kitchens, cafes,
              packaged food brands, delivery-first brands, and enterprise
              caterers. We adapt our playbooks to your operating style so the
              process feels collaborative, not bureaucratic.
            </p>
          </div>
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-brand text-white px-8 py-10 md:px-12 md:py-12">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Ready to start?
            </h2>
            <p className="text-white/80">
              Share your business goals and we will draft a licensing roadmap in
              under 24 hours with costs, documentation list, and launch dates.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:-translate-y-0.5"
            >
              Book a Consultation
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
