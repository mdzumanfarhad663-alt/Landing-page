"use client";

import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronRight,
  Facebook,
  Home,
  Instagram,
  Leaf,
  LineChart,
  Linkedin,
  Mail,
  PanelTop,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Twitter,
  Wrench,
  Zap
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

const SolarScene = dynamic(() => import("@/components/SolarScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[360px] items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.04]">
      <Sun className="h-10 w-10 animate-spin text-solar" />
    </div>
  )
});

const benefits = [
  {
    icon: LineChart,
    title: "Lower Electricity Bills",
    description: "Offset rising utility rates with solar systems designed around your real energy usage."
  },
  {
    icon: Leaf,
    title: "Clean Renewable Energy",
    description: "Generate bright, low-carbon power from your roof and reduce your household footprint."
  },
  {
    icon: Home,
    title: "Increase Property Value",
    description: "Premium solar upgrades can make homes and commercial sites more efficient and attractive."
  },
  {
    icon: ShieldCheck,
    title: "Reliable Long-Term Savings",
    description: "Durable equipment, smart monitoring, and strong warranties keep savings working for years."
  }
];

const steps = [
  ["01", "Free Consultation", "We review your goals, property, usage, and incentives with no pressure."],
  ["02", "Custom Solar Design", "Our designers model your roof, exposure, storage needs, and projected savings."],
  ["03", "Professional Installation", "Certified crews install, inspect, and activate your system with clean handoff."]
];

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    description: "Beautiful home solar systems sized for daily life, EVs, pools, and future upgrades.",
    accent: "from-solar/30 to-white/5"
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    description: "High-output arrays for offices, warehouses, retail sites, and multifamily properties.",
    accent: "from-eco/25 to-white/5"
  },
  {
    icon: BatteryCharging,
    title: "Solar Battery Storage",
    description: "Store excess production and keep essential circuits powered when the grid is unstable.",
    accent: "from-cyan-300/20 to-white/5"
  },
  {
    icon: Wrench,
    title: "Solar Maintenance",
    description: "Monitoring, diagnostics, panel care, and performance checks for long-term peace of mind.",
    accent: "from-white/15 to-solar/10"
  }
];

const testimonials = [
  {
    name: "Maya R.",
    role: "Homeowner",
    feedback: "SolarNova made the entire switch feel effortless. Our first full month cut the bill dramatically."
  },
  {
    name: "Daniel K.",
    role: "Operations Director",
    feedback: "The commercial design was sharp, clear, and financially practical. The install team was excellent."
  },
  {
    name: "Priya S.",
    role: "Property Investor",
    feedback: "Premium service from consultation to activation. The dashboard and battery setup are fantastic."
  }
];

function FadeIn({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-eco">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-white/68 md:text-lg">{description}</p>
    </FadeIn>
  );
}

function Button({
  children,
  variant = "primary",
  href = "#consultation"
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-solar text-navy shadow-glow hover:bg-sun"
      : "border border-white/15 bg-white/8 text-white hover:border-eco/60 hover:bg-white/12";

  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition duration-300 ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </a>
  );
}

export default function HomePage() {
  const [bill, setBill] = useState(220);
  const [propertyType, setPropertyType] = useState("Home");
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -80]);

  const savings = useMemo(() => {
    const multiplier = propertyType === "Commercial" ? 0.72 : propertyType === "Multifamily" ? 0.66 : 0.61;
    return Math.round(bill * multiplier);
  }, [bill, propertyType]);

  return (
    <main className="relative overflow-hidden">
      <div className="solar-grid pointer-events-none absolute inset-0 opacity-50" />
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-navy/65 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar text-navy shadow-glow">
              <Zap className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">SolarNova Energy</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/72 md:flex">
            <a className="transition hover:text-white" href="#benefits">Benefits</a>
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href="#savings">Savings</a>
            <a className="transition hover:text-white" href="#testimonials">Reviews</a>
          </div>
          <a
            href="#consultation"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-solar sm:inline-flex"
          >
            Free Quote
          </a>
        </nav>
      </header>

      <section className="relative min-h-screen px-5 pb-20 pt-32 md:pt-36 lg:px-8">
        <motion.div style={{ y: heroY }} className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-solar/30 bg-solar/10 px-4 py-2 text-sm font-semibold text-sun"
            >
              <Sparkles className="h-4 w-4" />
              Premium solar systems for homes and businesses
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Power Your Future with Clean Solar Energy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl"
            >
              Save money, reduce your carbon footprint, and switch to reliable renewable energy with SolarNova.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Button>Get Free Consultation</Button>
              <Button variant="secondary" href="#services">View Solar Plans</Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-3"
            >
              {[
                ["30%", "Avg. bill reduction"],
                ["25 yr", "Panel warranty"],
                ["24/7", "Smart monitoring"]
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <p className="text-2xl font-bold text-solar">{value}</p>
                  <p className="mt-1 text-xs leading-5 text-white/62">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="relative h-[460px] min-h-[420px] lg:h-[650px]"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-solar/22 via-eco/10 to-white/5 blur-3xl" />
            <SolarScene />
          </motion.div>
        </motion.div>
      </section>

      <section id="benefits" className="relative px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Why solar now"
          title="Cleaner power, better economics, premium care."
          description="SolarNova pairs high-performance equipment with thoughtful design so your energy upgrade feels simple, beautiful, and built to last."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <FadeIn key={benefit.title} delay={index * 0.06}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.015 }}
                  className="glass h-full rounded-3xl p-6 transition"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-solar/15 text-solar shadow-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="mt-4 leading-7 text-white/65">{benefit.description}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="relative px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="A clear path from first call to first kilowatt."
          description="Our process keeps every step transparent, from system design to permitting, installation, and activation."
        />
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {steps.map(([number, title, description], index) => (
            <FadeIn key={title} delay={index * 0.08}>
              <div className="glass relative h-full overflow-hidden rounded-3xl p-7">
                <div className="absolute right-5 top-5 text-6xl font-black text-white/[0.04]">{number}</div>
                <div className="mb-8 flex h-14 w-14 rotate-3 items-center justify-center rounded-2xl bg-gradient-to-br from-solar to-eco text-navy shadow-eco">
                  <PanelTop className="h-7 w-7" />
                </div>
                <p className="text-sm font-bold text-eco">{number}</p>
                <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-white/65">{description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="services" className="relative px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Solar plans"
          title="Installation services for every kind of property."
          description="From compact residential rooftops to large commercial arrays, SolarNova designs for performance, durability, and clean aesthetics."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={index * 0.06}>
                <motion.article
                  whileHover={{ y: -6 }}
                  className="glass group relative min-h-[260px] overflow-hidden rounded-3xl p-7"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-70 transition group-hover:opacity-100`} />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-solar">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-semibold">{service.title}</h3>
                      <p className="mt-4 max-w-xl leading-7 text-white/66">{service.description}</p>
                    </div>
                    <a href="#consultation" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-sun">
                      Explore service <ChevronRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section id="savings" className="relative px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeIn>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-eco">Savings calculator</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Estimate your monthly solar savings in seconds.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/68">
              Adjust your current electricity bill and property type to preview a polished, consultation-ready savings estimate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Federal incentives", "Battery ready", "Smart monitoring"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm text-white/75">
                  <CheckCircle2 className="h-4 w-4 text-eco" />
                  {item}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div id="consultation" className="glass rounded-[2rem] p-6 md:p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">Solar savings preview</h3>
                  <p className="mt-2 text-sm text-white/58">Interactive estimate for consultation planning</p>
                </div>
                <div className="rounded-2xl bg-eco/15 p-3 text-eco">
                  <BatteryCharging className="h-7 w-7" />
                </div>
              </div>
              <label className="text-sm font-semibold text-white/78" htmlFor="bill">Monthly electricity bill</label>
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-white/12 bg-white/8 p-4">
                <span className="text-2xl font-bold text-solar">$</span>
                <input
                  id="bill"
                  type="number"
                  min="50"
                  max="2000"
                  value={bill}
                  onChange={(event) => setBill(Number(event.target.value))}
                  className="w-full bg-transparent text-3xl font-semibold outline-none"
                />
              </div>
              <input
                aria-label="Monthly electricity bill slider"
                type="range"
                min="50"
                max="1000"
                value={Math.min(bill, 1000)}
                onChange={(event) => setBill(Number(event.target.value))}
                className="mt-5 w-full accent-solar"
              />
              <div className="mt-8">
                <p className="text-sm font-semibold text-white/78">Property type</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {["Home", "Commercial", "Multifamily"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setPropertyType(type)}
                      className={`min-h-12 rounded-2xl border px-3 text-sm font-bold transition ${
                        propertyType === type
                          ? "border-solar bg-solar text-navy shadow-glow"
                          : "border-white/12 bg-white/7 text-white/68 hover:border-eco/60 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-8 rounded-3xl border border-solar/25 bg-gradient-to-br from-solar/18 to-eco/10 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun">Estimated solar savings</p>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-5xl font-bold">${savings}</span>
                  <span className="pb-2 text-white/62">per month</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/65">
                  Exact savings depend on roof orientation, local rates, incentives, and final system size.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="testimonials" className="relative px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Customer stories"
          title="Trusted by homeowners and growing businesses."
          description="SolarNova customers choose us for practical savings, polished service, and systems that feel as premium as they perform."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.08}>
              <div className="glass h-full rounded-3xl p-7">
                <div className="mb-5 flex gap-1 text-solar">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="leading-8 text-white/76">"{testimonial.feedback}"</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-white/54">{testimonial.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="relative px-5 py-24 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-solar/20 bg-gradient-to-br from-solar/24 via-white/8 to-eco/16 p-8 text-center shadow-glow md:p-14">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-sun">Start brighter</p>
            <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              Ready to Start Saving with Solar?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/72">
              Get a custom solar plan, savings forecast, and installation timeline from a SolarNova specialist.
            </p>
            <div className="mt-9">
              <Button>Book Your Free Solar Consultation</Button>
            </div>
          </div>
        </FadeIn>
      </section>

      <footer className="relative border-t border-white/10 px-5 py-12 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-solar text-navy">
                <Zap className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold">SolarNova Energy</span>
            </div>
            <p className="mt-5 max-w-sm leading-7 text-white/58">
              Premium solar design, installation, battery storage, and maintenance for a cleaner energy future.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/7 text-white/70 transition hover:border-solar hover:text-solar"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <FooterColumn title="Quick links" links={["Benefits", "How it works", "Savings", "Reviews"]} />
          <FooterColumn title="Services" links={["Residential Solar", "Commercial Solar", "Battery Storage", "Maintenance"]} />
          <div>
            <h3 className="font-semibold">Contact info</h3>
            <div className="mt-5 space-y-4 text-sm text-white/62">
              <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-eco" /> +1 (555) 018-2040</p>
              <p className="flex items-center gap-3"><Mail className="h-4 w-4 text-eco" /> hello@solarnova.energy</p>
              <p>1200 Suncrest Avenue, Austin, TX</p>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/45">
          © 2026 SolarNova Energy. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-5 flex flex-col gap-3 text-sm text-white/62">
        {links.map((link) => (
          <a key={link} href="#" className="transition hover:text-solar">{link}</a>
        ))}
      </div>
    </div>
  );
}
