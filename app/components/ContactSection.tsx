import { Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { company } from "@/lib/company";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 lg:px-8"
    >
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            Get a personalized quote
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what you&apos;re looking to do.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted-foreground">
            A loan originator will follow up with options that fit your goals.
          </p>
          <div className="mt-10 flex flex-col gap-4 text-sm">
            <a href={company.phoneHref} className="flex items-center gap-3 hover:text-primary">
              <Phone className="size-5 text-primary" /> {company.phone}
            </a>
            <a href={company.emailHref} className="flex items-center gap-3 hover:text-primary">
              <Mail className="size-5 text-primary" /> {company.email}
            </a>
            <span className="flex items-center gap-3">
              <MapPin className="size-5 text-primary" /> {company.address}
            </span>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-10">
          <LeadForm compact />
        </div>
      </div>
    </section>
  );
}
