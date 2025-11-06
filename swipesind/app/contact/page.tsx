import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Swipesind",
  description:
    "Reach out to Swipesind for FSSAI licensing, Swiggy & Zomato onboarding, and GST registration support. Call, WhatsApp, or submit an inquiry form.",
};

const contactOptions = [
  {
    label: "Phone",
    value: "+91-9876543210",
  },
  {
    label: "Email",
    value: "hello@swipesind.com",
  },
  {
    label: "Office Hours",
    value: "Mon-Sat • 9:30 AM – 7:00 PM IST",
  },
  {
    label: "Address",
    value: "43 Startup Street, Indiranagar, Bengaluru, Karnataka 560038",
  },
];

const serviceOptions = [
  "FSSAI License",
  "Swiggy Onboarding",
  "Zomato Onboarding",
  "GST Registration",
  "Business Setup Consultancy",
];

type ContactPageProps = {
  searchParams?: {
    [key: string]: string | string[] | undefined;
  };
};

export default function ContactPage({ searchParams }: ContactPageProps) {
  const selectedService = (() => {
    const param = searchParams?.service;
    const value = Array.isArray(param) ? param[0] ?? "" : param ?? "";
    const normalized = value.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
    if (!normalized) return serviceOptions[0];
    const match = serviceOptions.find(
      (option) => option.toLowerCase() === normalized.toLowerCase(),
    );
    return match ?? serviceOptions[0];
  })();

  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand">
          Contact
        </span>
        <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
          Speak to our food business compliance team.
        </h1>
        <p className="max-w-3xl text-lg text-slate-600">
          Share your requirements and we will respond with a tailored roadmap
          within one business day. You can also reach us directly on phone or
          WhatsApp for urgent onboarding support.
        </p>
      </section>

      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            Inquiry Form
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Fill in the details and our consultants will schedule a free
            consultation to get your licensing process started.
          </p>
          <form
            className="mt-6 grid gap-4"
            action="https://formsubmit.co/hello@swipesind.com"
            method="POST"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New lead from Swipesind website" />
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Full Name
              <input
                required
                type="text"
                name="name"
                placeholder="Enter your name"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Email Address
              <input
                required
                type="email"
                name="email"
                placeholder="name@company.com"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Phone Number
              <input
                required
                type="tel"
                name="phone"
                placeholder="Preferred contact number"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Service Required
              <select
                name="service"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
                defaultValue={selectedService}
              >
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Message
              <textarea
                required
                name="message"
                placeholder="Tell us about your food business and goals"
                className="min-h-[120px] rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0042a1]"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {contactOptions.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-slate-900">
                    {item.label}:
                  </span>{" "}
                  {item.value}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              WhatsApp Chat
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Swipesind Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.033463036278!2d77.6408333153632!3d12.979741418364104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae166d9b7b0f8b%3A0xf9f5a6ba65ff8e4!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700236740000!5m2!1sen!2sin"
              className="h-80 w-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
