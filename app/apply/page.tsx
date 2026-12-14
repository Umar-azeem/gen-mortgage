"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { company, NY_SITE_AUTHORIZED, onlineStates } from "@/lib/company";
import { NyNotice } from "@/components/LeadForm";

export default function ApplyPage() {
  const [state, setState] = useState("");
  const nyBlocked = state === "NY" && !NY_SITE_AUTHORIZED;

  return (
    <main className="pt-36">
      <section className="mx-auto max-w-2xl px-5 pb-24 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          Apply online
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          Start your application.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Our secure online application takes about 15 minutes. First, tell us
          where the property is located.
        </p>

        <label className="mt-10 flex flex-col gap-2 text-sm font-medium">
          Property state
          <select
            className="rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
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

        <div className="mt-8">
          {nyBlocked ? (
            <NyNotice />
          ) : state ? (
            <a
              href={company.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Continue to secure application <ArrowUpRight className="size-4" />
            </a>
          ) : null}
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          We are licensed in Connecticut, Massachusetts and Florida, and
          registered in New York. Property in another state? Call us at{" "}
          <a href={company.phoneHref} className="text-primary underline">
            {company.phone}
          </a>
          .
        </p>
      </section>
    </main>
  );
}
