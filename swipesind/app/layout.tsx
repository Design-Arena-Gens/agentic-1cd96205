import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-1cd96205.vercel.app"),
  title: {
    default: "Swipesind | FSSAI License & Food Business Onboarding Experts",
    template: "%s | Swipesind",
  },
  description:
    "Swipesind helps food businesses secure FSSAI licenses, complete Swiggy & Zomato onboarding, and register GST faster with expert legal support across India.",
  keywords: [
    "Swipesind",
    "FSSAI license registration online",
    "Swiggy onboarding help",
    "Zomato partner registration",
    "food business license India",
    "cloud kitchen compliance",
    "food startup registration",
  ],
  openGraph: {
    title: "Swipesind | FSSAI License & Food Business Onboarding Experts",
    description:
      "Trusted legal partner for food businesses. Get FSSAI licenses, Swiggy & Zomato onboarding, GST registration, and business setup support.",
    url: "https://agentic-1cd96205.vercel.app",
    siteName: "Swipesind",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swipesind | FSSAI License & Food Business Onboarding Experts",
    description:
      "Expert guidance for FSSAI licensing, Swiggy & Zomato onboarding, GST registration, and food business compliance across India.",
  },
  alternates: {
    canonical: "https://agentic-1cd96205.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Swipesind",
    image: "https://agentic-1cd96205.vercel.app/og-image.svg",
    url: "https://agentic-1cd96205.vercel.app",
    telephone: "+91-9876543210",
    email: "hello@swipesind.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "43 Startup Street",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560001",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/company/swipesind",
      "https://www.facebook.com/swipesind",
    ],
    priceRange: "$$",
    description:
      "Swipesind streamlines FSSAI licensing, Swiggy & Zomato onboarding, and GST registration for food businesses across India.",
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand font-semibold text-white">
                S
              </span>
              <span className="text-lg font-semibold text-slate-900">
                Swipesind
              </span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg md:inline-flex"
            >
              Book a Consultation
            </Link>
          </div>
        </header>
        <div className="mx-auto flex min-h-[calc(100vh-280px)] w-full max-w-6xl flex-1 flex-col px-4 md:px-6">
          <main className="flex-1 py-10 md:py-16">{children}</main>
        </div>
        <footer className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-10">
            <div className="grid gap-8 md:grid-cols-4">
              <div className="space-y-3">
                <Link href="/" className="flex items-center gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand font-semibold text-white">
                    S
                  </span>
                  <span className="text-lg font-semibold text-slate-900">
                    Swipesind
                  </span>
                </Link>
                <p className="text-sm text-slate-600">
                  Your trusted legal partner for food business compliance, from
                  FSSAI licensing to marketplace onboarding.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Quick Links
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition hover:text-brand"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Services
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>FSSAI Licensing & Renewal</li>
                  <li>Swiggy Onboarding</li>
                  <li>Zomato Partner Registration</li>
                  <li>GST & Business Registration</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Contact
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  +91-9876543210
                  <br />
                  hello@swipesind.com
                  <br />
                  Bengaluru, India
                </p>
                <Link
                  href="https://wa.me/919876543210"
                  target="_blank"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:underline"
                >
                  Chat on WhatsApp
                </Link>
              </div>
            </div>
            <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} Swipesind. All rights reserved.</p>
              <p>FSSAI License · Swiggy & Zomato Onboarding · GST Registration</p>
            </div>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </body>
    </html>
  );
}
