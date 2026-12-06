
import Link from "next/link";

export const metadata = {
  title: "About MintAI | Our Story, Founder & Health Platform",
  description:
    "Discover MintAI, an India-based AI-powered health and beauty wellness platform founded by Md Babar in Vapi, Gujarat.",
};

const services = [
  {
    number: "01",
    icon: "📄",
    title: "Health Report Scanner",
    description:
      "Understand important values in your health reports through simple explanations. MintAI aims to make health information easier to understand.",
    status: "Available",
    href: "/report-scanner",
  },
  {
    number: "02",
    icon: "👨‍⚕️",
    title: "Find a Doctor",
    description:
      "Explore doctor profiles, medical specialties and locations. Our goal is to make discovering healthcare professionals easier.",
    status: "Coming Soon",
    href: "/doctors",
  },
  {
    number: "03",
    icon: "🧪",
    title: "Book Lab Tests",
    description:
      "Discover diagnostic tests and laboratory services, with the long-term goal of making test discovery and booking more convenient.",
    status: "Coming Soon",
    href: "/lab-tests",
  },
  {
    number: "04",
    icon: "🏥",
    title: "Hospitals & Clinics",
    description:
      "Explore hospitals, clinics and healthcare facilities, including information that can help people compare available services.",
    status: "Coming Soon",
    href: "/hospitals",
  },
  {
    number: "05",
    icon: "🚑",
    title: "Ambulance Booking",
    description:
      "Our planned ambulance discovery service aims to help users find emergency transport options more conveniently.",
    status: "Coming Soon",
    href: "/ambulance",
  },
  {
    number: "06",
    icon: "🛍️",
    title: "Health & Beauty Store",
    description:
      "Explore health, wellness and beauty product concepts, with product information and affiliate recommendations where available.",
    status: "Explore Store",
    href: "/store",
  },
  {
    number: "07",
    icon: "🧮",
    title: "AI Health Tools",
    description:
      "Use free wellness calculators and educational tools to explore fitness, nutrition, body measurements and everyday wellness.",
    status: "100% Free",
    href: "/tools",
  },
  {
    number: "08",
    icon: "📚",
    title: "Health & Beauty Blogs",
    description:
      "Read educational articles about skincare, haircare, Ayurveda, fitness, nutrition and everyday wellness.",
    status: "Read Articles",
    href: "/blog",
  },
];

const values = [
  {
    icon: "🆓",
    title: "Accessible Wellness",
    description:
      "We believe useful wellness information and our health calculators should be accessible to everyone.",
  },
  {
    icon: "🔍",
    title: "Transparency",
    description:
      "We aim to present clear information, distinguish educational content from medical advice and communicate limitations honestly.",
  },
  {
    icon: "🔒",
    title: "Privacy Awareness",
    description:
      "We believe personal information deserves careful handling and responsible data practices.",
  },
  {
    icon: "",
    title: "Made in India",
    description:
      "Built in India with the vision of making digital wellness resources more accessible to Indian users.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f4faf6] text-[#123d30]">

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            ABOUT MINTAI
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Making Health & Beauty
            <span className="block text-emerald-600">
              Easier to Understand.
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
            MintAI is an India-based AI-powered Health & Beauty Assistant
            and wellness platform. We bring together educational health
            content, free wellness calculators, health report explanations,
            product discovery and digital healthcare services in one place.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/tools"
              className="rounded-xl bg-emerald-700 px-7 py-4 font-semibold !text-white shadow-lg transition hover:bg-emerald-800"
            >
              Explore Free Tools →
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-emerald-200 bg-white px-7 py-4 font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Visit MintAI
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div className="grid gap-10 rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
              WHO WE ARE
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              One Platform. A More Considered Approach to Wellness.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Health and beauty information can often feel confusing.
              People search across different websites to understand
              health reports, compare products, learn about ingredients
              and find reliable wellness information.
            </p>
            <p>
              MintAI aims to bring these everyday discovery experiences
              together through technology, educational resources and
              easy-to-use digital tools.
            </p>
            <p>
              Our goal is simple: help people make more informed
              everyday wellness decisions.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="max-w-4xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            OUR STORY
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            A Vision That Started in Vapi, Gujarat.
          </h2>

          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
            <p>
              MintAI was founded by Md Babar with a simple idea:
              make health, beauty and wellness information easier
              to discover and understand.
            </p>

            <p>
              Based in Vapi, Gujarat, the project began with the
              vision of building an India-focused digital wellness
              platform that combines useful information, practical
              tools and AI-powered assistance.
            </p>

            <p>
              Instead of limiting the experience to articles alone,
              MintAI is being developed as a wider platform covering
              health report understanding, wellness calculators,
              product discovery, educational blogs and healthcare
              service discovery.
            </p>

            <p>
              We are building MintAI step by step, with a focus on
              accessibility, transparency and long-term usefulness.
            </p>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-3xl bg-[#e5f5eb] p-7 md:p-12">
          

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
              FOUNDER & VISION
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Md Babar
            </h2>

            <p className="mt-2 font-semibold text-emerald-700">
              Founder – MintAI
            </p>

            <div className="mt-6 space-y-4 leading-8 text-slate-600">
              <p>
                Md Babar is an entrepreneur from Vapi, Gujarat,
                India, and the founder of MintAI.
              </p>

              <p>
                He started MintAI with the vision of creating an
                accessible digital platform where people can
                explore health and beauty information, use free
                wellness tools and discover useful products and
                healthcare services.
              </p>

              <p>
                His focus is on building a practical, technology-driven
                wellness platform that brings useful digital resources
                closer to everyday users.
              </p>
            </div>

            <p className="mt-6 text-sm font-semibold text-slate-500">
              Based in Vapi, Gujarat, India
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2 md:px-10">
        <div className="rounded-3xl bg-[#075c42] p-8 text-white md:p-11">
          <span className="text-4xl">🎯</span>
          <h2 className="mt-5 text-3xl font-bold">Our Mission</h2>
          <p className="mt-5 leading-8 text-emerald-50">
            To make everyday health and beauty information,
            educational resources and practical wellness tools
            easier to access and understand through technology.
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm md:p-11">
          <span className="text-4xl">🌱</span>
          <h2 className="mt-5 text-3xl font-bold">Our Vision</h2>
          <p className="mt-5 leading-8 text-slate-600">
            To grow into a trusted India-focused digital wellness
            platform that connects people with useful health
            information, tools, products and healthcare services.
          </p>
        </div>
      </section>

      {/* EIGHT SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            WHAT WE ARE BUILDING
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Explore the MintAI Platform
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            MintAI brings together eight areas of health, beauty
            and wellness discovery. Some services are available
            today, while others are part of our development roadmap.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.number}
              href={service.href}
              className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{service.icon}</span>
                <span className="text-sm font-bold text-emerald-700">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {service.description}
              </p>

              <p className="mt-5 text-sm font-bold text-emerald-700">
                {service.status} →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FREE TOOLS */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
                OPEN ACCESS TOOLS
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                100% Free Wellness Calculators & Tools
              </h2>

              <p className="mt-5 max-w-3xl leading-8 text-slate-600">
                MintAI provides free wellness calculators to help
                users explore everyday health and fitness estimates.
                Our tools are designed for educational and general
                informational purposes.
              </p>

              <p className="mt-4 font-semibold text-emerald-700">
                No paid subscription is required to use the free tools.
              </p>
            </div>

            <Link
              href="/tools"
              className="inline-flex justify-center rounded-xl bg-emerald-700 px-7 py-4 font-semibold !text-white transition hover:bg-emerald-800"
            >
              Explore Free Tools →
            </Link>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "BMI Calculator",
              "Body Measurement Tools",
              "Nutrition & Fitness Calculators",
              "Everyday Wellness Calculators",
            ].map((tool) => (
              <div
                key={tool}
                className="rounded-xl bg-[#f0f8f3] p-5 font-semibold text-slate-700"
              >
                ✓ {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            SIMPLE BY DESIGN
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            How MintAI Helps
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "🔎",
              title: "Discover",
              text: "Explore wellness articles, calculators, products and healthcare information.",
            },
            {
              icon: "📊",
              title: "Understand",
              text: "Use educational tools and simple explanations to understand general wellness information.",
            },
            {
              icon: "💡",
              title: "Make Informed Choices",
              text: "Use the information as a starting point for more informed everyday decisions.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-sm"
            >
 
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-3xl bg-[#e5f5eb] p-8 md:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            OUR COMMUNITY
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Designed for People and Healthcare Partners
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["👨‍👩‍👧‍👦", "Individuals & Families"],
              ["🩺", "Doctors & Clinics"],
              ["🧪", "Diagnostic Laboratories"],
              ["🏥", "Hospitals & Healthcare Providers"],
            ].map(([icon, title]) => (
              <div key={title} className="rounded-2xl bg-white p-6">
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 font-bold">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            WHAT MATTERS TO US
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Our Core Values
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center text-3xl">
  {value.title === "Made in India" ? (
    <svg
      width="36"
      height="27"
      viewBox="0 0 48 36"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Indian national flag"
    >
      <rect width="48" height="12" fill="#FF9933" />
      <rect y="12" width="48" height="12" fill="#FFFFFF" />
      <rect y="24" width="48" height="12" fill="#138808" />
      <circle cx="24" cy="18" r="5" fill="none" stroke="#000080" strokeWidth="1" />
      <circle cx="24" cy="18" r="1" fill="#000080" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1="24"
          y1="13.5"
          x2="24"
          y2="14.5"
          stroke="#000080"
          strokeWidth="0.5"
          transform={`rotate(${i * 15} 24 18)`}
        />
      ))}
    </svg>
  ) : (
    value.icon
  )}
</div>
              <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PARTNERSHIPS */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-3xl bg-[#075c42] p-8 text-white md:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-200">
            LET'S BUILD TOGETHER
          </p>

          <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">
            Interested in Working with MintAI?
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-emerald-50">
            We welcome conversations with hospitals, clinics,
            diagnostic laboratories, healthcare professionals and
            potential business partners who share our vision of
            making wellness resources more accessible.
          </p>

          <a
            href="mailto:support@mintai.in?subject=MintAI%20Business%20Enquiry"
            className="mt-8 inline-flex items-center rounded-xl bg-emerald-700 px-7 py-4 font-bold !text-white transition hover:bg-emerald-800"
          >
            Contact MintAI →
          </a>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="font-bold text-amber-900">
            Important Health Disclaimer
          </h2>
          <p className="mt-3 text-sm leading-7 text-amber-900">
            MintAI provides general educational and informational
            wellness content and estimates. Our tools and AI-generated
            explanations are not medical diagnoses or a substitute
            for professional medical advice, diagnosis or treatment.
            Always consult a qualified healthcare professional
            regarding medical concerns and before making healthcare
            decisions.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Welcome to MintAI
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
          A more considered way to explore health, beauty and
          everyday wellness.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-xl bg-emerald-700 px-8 py-4 font-bold !text-white transition hover:bg-emerald-800"
        >
          Explore MintAI →
        </Link>
      </section>

    </main>
  );
}
