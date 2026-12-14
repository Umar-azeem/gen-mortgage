"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import {
  company,
  NY_SITE_AUTHORIZED,
  onlineStates,
} from "@/lib/company";

const goals = [
  "Buying a home",
  "Refinancing for a lower payment",
  "Refinancing for cash out",
  "Home equity line of credit (HELOC)",
  "Investment property (DSCR)",
  "Relocating to Florida (jumbo)",
  "Not sure yet",
];

const inputCls =
  "rounded-xl border border-input bg-background/50 px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20";

export function NyNotice({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm leading-relaxed ${className}`}
      role="status"
    >
      <p className="font-semibold text-foreground">New York residents</p>
      <p className="mt-2 text-muted-foreground">
        This website has not been approved by the New York State Department of
        Financial Services and is not intended for New York consumers. Please
        contact us directly at{" "}
        <a href={company.phoneHref} className="font-medium text-primary underline">
          {company.phone}
        </a>{" "}
        or{" "}
        <a href={company.emailHref} className="font-medium text-primary underline">
          {company.email}
        </a>
        .
      </p>
    </div>
  );
}

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState("");
  const [sent, setSent] = useState(false);
  const nyBlocked = state === "NY" && !NY_SITE_AUTHORIZED;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (nyBlocked) return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const subject = encodeURIComponent(`Mortgage inquiry from ${get("name")}`);
    const body = encodeURIComponent(
      `Name: ${get("name")}
Phone: ${get("phone")}
Email: ${get("email")}
Property state: ${get("state")}
Looking to: ${get("goal")}

Message:
${get("message") || "No additional message provided."}

---
Sent from the Generation Mortgage website.`,
    );
    // TODO: replace mailto with a CRM / form endpoint so leads are captured
    // even if the visitor has no email app configured.
    window.location.href = `${company.emailHref}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-green-500/10">
          <Check size={28} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight">
          Thanks for reaching out.
        </h3>
        <p className="mt-3 max-w-sm text-muted-foreground">
          Your email app should have opened with your details filled in. Press
          send and we will be in touch. If it didn&apos;t open, call us at{" "}
          <a href={company.phoneHref} className="text-primary underline">
            {company.phone}
          </a>
          .
        </p>
        <button
          className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          onClick={() => setSent(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <label className="flex flex-col gap-2 text-sm font-medium">
        Full name *
        <input className={inputCls} required name="name" autoComplete="name" />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Phone *
          <input
            className={inputCls}
            required
            type="tel"
            name="phone"
            autoComplete="tel"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email *
          <input
            className={inputCls}
            required
            type="email"
            name="email"
            autoComplete="email"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Property state *
          <select
            className={inputCls}
            required
            name="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
          >
            <option value="" disabled>
              Select a state
            </option>
            {onlineStates.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          What are you looking to do? *
          <select className={inputCls} required name="goal" defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {goals.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>

      {nyBlocked ? (
        <NyNotice />
      ) : (
        <>
          {!compact && (
            <label className="flex flex-col gap-2 text-sm font-medium">
              Anything else we should know?
              <textarea
                className={`${inputCls} resize-none`}
                name="message"
                rows={4}
              />
            </label>
          )}
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Send my request <ArrowRight size={17} />
          </button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            By submitting, you agree that Generation Mortgage may contact you by
            phone, text, or email about your inquiry. Message and data rates may
            apply; reply STOP to opt out. See our{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
            . Prefer to talk?{" "}
            <a href={company.phoneHref} className="inline-flex items-center gap-1 text-primary underline">
              <Phone className="size-3" /> {company.phone}
            </a>
          </p>
        </>
      )}
    </form>
  );
}
