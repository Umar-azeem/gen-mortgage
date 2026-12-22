import { pageMeta } from "@/lib/site";
import { approvedClaims } from "@/lib/company";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  Users,
  Headphones,
} from "lucide-react";
import { loanPrograms } from "@/app/data/loanPrograms";
import { Hero } from "@/components/Hero";
import {
  Home,
  TrendingUp,
  RefreshCw,
  Shield,
  Award,
  Building2 as BuildingIcon,
  Landmark,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Heart,
  Star,
} from "lucide-react";

export const metadata = pageMeta(
  "About Us",
  "Generation Mortgage was founded in 2005 by Gerald Rothman Jr. in Manchester, CT. Licensed in CT, MA and FL; registered in NY. NMLS #21779.",
  "/about",
);

const teamMembers = [
  {
    name: "Gerald Rothman Jr.",
    title: "Founder",
    email: "jerry@generationmtg.com",
    phone: "860-812-0252",
    nmls: "NMLS #109955",
    image: "", // add the approved headshot of Gerald Rothman Jr.
    bio: "Gerald founded Generation Mortgage in 2005 in Manchester, CT. He is dedicated to creating a client-focused mortgage experience built on excellence, transparency, and honesty.",
  },
  {
    name: "Dustin Mack",
    title: "Partner",
    email: "jerry@generationmtg.com",
    phone: "860-812-0252",
    nmls: "NMLS #135966",
    image: "", // add the approved headshot of Dustin Mack
    bio: "Dustin joined Generation Mortgage in 2010 and worked strategically with Jerry to put a client-focused mortgage experience into effect.",
  },
];

// Cards for the nine approved programs that have pages. (The old list
// linked to FRM, Home Equity and Reverse Mortgage pages that do not exist.)
const cardIcons: Record<string, typeof Home> = {
  "fha-loans": Shield,
  "va-home-loans": Award,
  "dpa-loans": Home,
  "jumbo-loans": BuildingIcon,
  refinance: RefreshCw,
  "non-qm-loans": Landmark,
  "rehab-loans": Home,
  "usda-loans": Home,
  "adjustable-rate-arm-loans": TrendingUp,
};
const loanCategories = loanPrograms.map((p) => ({
  label: p.title,
  slug: p.slug,
  icon: cardIcons[p.slug] ?? Home,
}));

const stats = [
  {
    icon: Star,
    label: "Since 2005",
    description: `${new Date().getFullYear() - 2005} years in business`,
  },
  ...(approvedClaims.founderSince1992
    ? [
        {
          icon: Clock,
          label: "Since 1992",
          description: "Founder originating mortgages",
        },
      ]
    : []),
  { icon: BadgeCheck, label: "NMLS #21779", description: "Company license ID" },
  { icon: Heart, label: "CT · MA · FL · NY", description: "Licensed / registered" },
];

export default function AboutPage() {
  return (
    <main className="pt-36 overflow-x-hidden">
      <Hero />

      {/* Company Stats Banner */}
      <section className="bg-primary/5 border-y border-primary/10 py-8">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            className={`grid gap-4 ${
              stats.length === 4
                ? "grid-cols-2 md:grid-cols-4"
                : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="mx-auto size-8 text-primary mb-2" />
                <p className="text-2xl font-bold text-primary">{stat.label}</p>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8 lg:pb-16">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          About Generation Mortgage
        </p>
        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-[-.05em] sm:text-7xl">
          Your trusted mortgage broker.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          Generation Mortgage was founded in 2005 by Gerald Rothman Jr. in
          Manchester, CT. We know what it is like to buy a home because we have
          been through it before.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Our Story
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight">
              Making homeownership a reality for generations to come.
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                We are a family owned and operated company with strong core
                values. Our main goals are to provide every client with
                excellence, transparency, and honesty through every aspect of
                the mortgage process.
              </p>
              <p>
                In 2010, Dustin Mack came on board and worked strategically with
                Jerry to put into effect a client focused mortgage experience.
              </p>
              <div className="rounded-lg bg-primary/5 p-4 space-y-2">
                <p className="text-sm">
                  <span className="font-semibold">Company founded:</span> 2005,
                  Manchester, CT
                  <br />
                  <span className="font-semibold">Founder:</span> Gerald
                  Rothman Jr.
                  {approvedClaims.founderSince1992 &&
                    ", originating mortgages since 1992"}
                  <br />
                  <span className="font-semibold">Founder NMLS ID:</span>{" "}
                  #109955
                  <br />
                  <span className="font-semibold">Company NMLS ID:</span>{" "}
                  #21779
                </p>
              </div>
              <p className="text-sm text-muted-foreground/70">
                Total finance charges may be higher over the life of the loan.
              </p>
            </div>
            <Button href="/apply" className="mt-6 self-start">
              Apply Now <ArrowUpRight className="ml-1 size-4" />
            </Button>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Contact Information
            </h3>

            <div className="mt-6 space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="size-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <a
                    href="tel:+18608120252"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    860-812-0252
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Mail className="size-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a
                    href="mailto:jerry@generationmtg.com"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    jerry@generationmtg.com
                  </a>
                </div>
              </div>

              {/* Addresses */}
              <div className="flex items-start gap-3 border-t border-border pt-4">
                <MapPin className="size-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Office Location</p>
                  <p className="text-sm text-muted-foreground">
                    105 East Center Street, Manchester, CT 06040
                    <br />
                    <span className="text-xs text-muted-foreground/60">
                      (by appointment)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Programs Quick Links */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            Our Loan Programs
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Find the right mortgage for you
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loanCategories.map((category) => {
            const program = loanPrograms.find((p) => p.slug === category.slug);
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                href={`/loan-programs/${category.slug}`}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-3 rounded-lg bg-primary/10 p-2.5 w-fit text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-medium group-hover:text-primary transition-colors">
                  {category.label}
                </h3>
                {program && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {program.accent}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowUpRight className="ml-1 size-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Our Values
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              What drives us
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              We constantly work on delivering the best loan services to our
              clients. Our officer will walk you through every step of the loan
              application and approval process.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                label: "Integrity",
                desc: "We operate with complete honesty and transparency",
              },
              {
                icon: Heart,
                label: "Honesty",
                desc: "Truthful communication at every step",
              },
              {
                icon: Star,
                label: "Professionalism",
                desc: "Highest standards of service excellence",
              },
              {
                icon: Users,
                label: "Altruism",
                desc: "Genuine care for our clients' well-being",
              },
              {
                icon: BadgeCheck,
                label: "Competency",
                desc: "Expert knowledge and skilled execution",
              },
              {
                icon: TrendingUp,
                label: "Industry Knowledge",
                desc: "Decades of mortgage expertise",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border bg-background p-6 text-center transition-all hover:border-primary/20 hover:shadow-lg"
              >
                <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  <value.icon className="size-6" />
                </div>
                <h4 className="mt-4 font-semibold">{value.label}</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Meet Our Team
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Experts you can trust
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Our team of dedicated professionals is here to guide you through every step
              of your home financing journey.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="rounded-3xl border border-border bg-background p-6 transition-all hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-start gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-primary/20">
                    {member.image && (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <p className="text-sm font-medium text-primary">{member.title}</p>
                    <p className="text-xs text-muted-foreground">{member.nmls}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="size-4 text-primary" />
                    {member.email}
                  </a>
                  <a
                    href={`tel:${member.phone.replace(/\./g, "")}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="size-4 text-primary" />
                    {member.phone}
                  </a>
                  {member.phone2 && (
                    <a
                      href={`tel:${member.phone2.replace(/\./g, "")}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors ml-6"
                    >
                      <Phone className="size-4 text-primary/70" />
                      {member.phone2}
                    </a>
                  )}
                </div>

                {member.bio && (
                  <p className="mt-4 text-sm text-muted-foreground line-clamp-3">
                    {member.bio}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* How We Work Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              How We Work
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your journey to homeownership
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              We constantly work on delivering the best loan services to our
              clients. Our officer will walk you through every step of the loan
              application and approval process – from answering questions, to
              closing your loan quickly.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Apply Online Process */}
            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="text-2xl font-semibold flex items-center gap-2">
                <span className="text-primary">Apply Online</span>
                <ArrowUpRight className="size-5 text-primary" />
              </h3>
              <div className="mt-6 space-y-4">
                {[
                  {
                    step: "1",
                    label: "Apply Online",
                    desc: "Start your application",
                  },
                  {
                    step: "2",
                    label: "Enter Your Information",
                    desc: "10 minutes",
                  },
                  { step: "3", label: "Pre-Approved", desc: approvedClaims.processTimelines ? "<4 hours" : "" },
                  { step: "4", label: "CTC", desc: approvedClaims.processTimelines ? "<18 Days" : "" },
                  {
                    step: "5",
                    label: "Close",
                    desc: approvedClaims.processTimelines ? "<21 Days (on Conforming Loans)" : "",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-4 rounded-xl bg-muted/50 p-4"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      {item.desc && (
                        <p className="text-sm text-muted-foreground">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Consultation Process */}
            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="text-2xl font-semibold flex items-center gap-2">
                <span className="text-primary">Consultation</span>
                <Users className="size-5 text-primary" />
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Need additional information...
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { step: "1", label: "Schedule a Free Consultation" },
                  { step: "2", label: "Discuss your financial goal" },
                  {
                    step: "3",
                    label: "Review your condition and find a solution",
                  },
                  { step: "4", label: "Help you prepare required items" },
                  { step: "5", label: "Help you get Pre-Approved" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-4 rounded-xl bg-muted/50 p-4"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {item.step}
                    </div>
                    <p className="font-medium">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="rounded-3xl bg-gradient-to-r from-[#9D283F] to-[#7a1f2f] p-8 sm:p-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to start your journey?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-white/80">
            Knowledge and experience make the difference in your mortgage.
            We will guide you through every step, from application to
            closing.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/apply"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-[#9D283F] transition-all hover:scale-105 hover:bg-[white]/90"
            >
              Apply Now
            </Link>
            <Link
              href="/loan-programs"
              className="rounded-full bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              View Loan Programs
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/60">
            We build partnerships, one loan at a time.
          </p>
        </div>
      </section>
    </main>
  );
}
