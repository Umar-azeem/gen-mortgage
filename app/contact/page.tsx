"use client";

import { useState, useEffect } from "react";
import { LeadForm } from "@/components/LeadForm";
import { company } from "@/lib/company";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Check,
  ArrowRight,
  Lock,
} from "lucide-react";

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="pt-16 overflow-x-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560520653-9e0e4c89a7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            }}
          />
          {/* Gradient Overlay with opacity */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          <div className="absolute inset-0 bg-primary/5" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 text-center">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary animate-pulse">
              Get in touch
            </p>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-.05em] sm:text-7xl lg:text-8xl">
              Let's make homeownership
              <span className="text-primary block sm:inline"> a reality.</span>
            </h1>
            <p className="mt-8 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
              We are here to guide you through every part of the mortgage
              process.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Contact Form Section */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32 -mt-8 relative z-20">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Start a conversation
            </p>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
              Start your homeownership journey.
            </h2>
            <p className="mt-8 max-w-md text-lg leading-8 text-muted-foreground">
              Tell us what you are looking for and we will help you find the
              right mortgage solution.
            </p>

            {/* Contact Info */}
            <div className="mt-12 flex flex-col gap-5 text-sm">
              <a
                href={company.phoneHref}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="size-5 text-primary group-hover:scale-110 transition-transform" />
                Call us: {company.phone}
              </a>
              <a
                href={company.emailHref}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Mail className="size-5 text-primary group-hover:scale-110 transition-transform" />
                {company.email}
              </a>
              <span className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="size-5 text-primary" />
                {company.address}
                <span className="text-xs text-muted-foreground/60">
                  (by appointment)
                </span>
              </span>
            </div>

            {/* Social Media Links */}
            <div className="mt-10">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                Connect with us
              </p>
              <div className="flex gap-4">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/generationmortgage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#c13584] hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-6"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 448 512"
                    className="size-5"
                  >
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/generationmortgage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#1877f2] hover:text-white transition-all duration-300 hover:scale-110 hover:-rotate-6"
                  aria-label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 320 512"
                    className="size-5"
                  >
                    <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-card/80 backdrop-blur-sm p-6 sm:p-10 shadow-2xl hover:shadow-primary/5 transition-shadow duration-300">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
