import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Swipesind",
  description:
    "Discover the Swipesind story, our mission, and why food brands trust us for FSSAI licensing, Swiggy onboarding, and GST registration across India.",
};

const milestones = [
  {
    year: "2017",
    title: "Swipesind Founded",
    description:
      "Started by compliance experts to bridge the gap between regulators and emerging food brands in India.",
  },
  {
    year: "2019",
    title: "Marketplace Partnerships",
    description:
      "Built direct liaison support with Swiggy and Zomato city teams to fast-track onboarding approvals.",
  },
  {
    year: "2022",
    title: "Pan-India Coverage",
    description:
      "Expanded consultant network to 20+ cities enabling on-ground support for inspections and renewals.",
  },
  {
    year: "2024",
    title: "480+ Brands Supported",
    description:
      "Empowered family-run eateries, cloud kitchens, and bold food startups to stay compliant while scaling.",
  },
];

const trustFactors = [
  "Dedicated case manager for every project",
  "Transparent pricing with milestone-based billing",
  "Legal drafts reviewed by licensed practitioners",
  "Secure handling of sensitive business documents",
];

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand">
          Our Story
        </span>
        <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
          Building trust for India&apos;s most ambitious food entrepreneurs.
        </h1>
        <p className="max-w-3xl text-lg text-slate-600">
          Swipesind was born out of a simple insight: brilliant food ideas often
          stumble when faced with complex legal paperwork. We combine a veteran
          compliance team, smart workflows, and human guidance to help founders
          stay focused on product and growth. From single-kitchen cloud brands to
          multi-city franchises, we ensure every operational step is fully
          compliant so you can scale with confidence.
        </p>
      </section>

      <section className="grid gap-10 rounded-3xl bg-slate-50 px-6 py-10 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div className="space-y-5">
          <h2 className="text-2xl font-semibold text-slate-900">
            Mission & Impact
          </h2>
          <p className="text-slate-600">
            Our mission is to make regulatory compliance invisible for food
            founders. We blend technology-enabled workflows with on-ground
            expertise to deliver fast, predictable results. Every process is
            documented, every milestone communicated, and every query answered in
            plain language without legal jargon.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Client Satisfaction Score
              </p>
              <p className="mt-3 text-4xl font-bold text-slate-900">4.9/5</p>
              <p className="mt-1 text-xs text-slate-500">
                Based on 380+ verified project reviews
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Average License Time
              </p>
              <p className="mt-3 text-4xl font-bold text-slate-900">12 days</p>
              <p className="mt-1 text-xs text-slate-500">
                From document submission to approval
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Why food brands stay with us
          </h3>
          <ul className="space-y-3 text-sm text-slate-600">
            {trustFactors.map((factor) => (
              <li
                key={factor}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand/10 text-brand">
                  ✓
                </span>
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-slate-900">Our Journey</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {milestones.map((milestone) => (
            <div
              key={milestone.year}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                {milestone.year}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {milestone.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-brand text-white px-8 py-10 md:px-12 md:py-12">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold md:text-4xl">
              We grow when your food brand grows.
            </h2>
            <p className="text-white/80">
              Join hundreds of founders who trust Swipesind for ongoing
              compliance, documentation renewals, and expansion plans. We are
              committed to being the most responsive and dependable partner for
              your brand&apos;s legal foundations.
            </p>
          </div>
          <div className="rounded-2xl border border-white/30 bg-white/10 p-6 text-sm text-white/80">
            <p>
              “Swipesind has been a game-changer for our franchise rollout.
              Their proactive reminders and audit-ready files give our investors
              total confidence.”
            </p>
            <p className="mt-4 text-sm font-semibold text-white">
              Karan Bedi, Co-founder, DosaXpress
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
