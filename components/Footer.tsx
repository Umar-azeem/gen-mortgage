import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { loanPrograms } from "@/app/data/loanPrograms";
import { company, NY_SITE_AUTHORIZED, RATE_DISCLAIMER } from "@/lib/company";

function EqualHousingIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M32 4 2 22v6h6v32h48V28h6v-6L32 4Zm18 50H14V25.5L32 14l18 11.5V54Z" />
      <rect x="20" y="30" width="24" height="5" />
      <rect x="20" y="40" width="24" height="5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="rounded-xl border-t border-border bg-[#9D283F] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/img/gen.png"
              alt="Generation Mortgage logo"
              width={192}
              height={80}
              className="h-20 w-auto object-contain"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/90">
            Excellence, transparency, and honesty through every part of the
            mortgage process.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold">Explore</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/about">About</Link>
            <Link href="/loan-programs">Loan Programs</Link>
            <Link href="/apply">Apply Now</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold">Loan programs</h3>
          <div className="flex flex-col gap-3 text-sm">
            {loanPrograms.map((p) => (
              <Link key={p.slug} href={`/loan-programs/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold">Contact us</h3>
          <div className="flex flex-col gap-3 text-sm">
            <a href={company.phoneHref} className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" /> {company.phone}
            </a>
            <a href={company.emailHref} className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" /> {company.email}
            </a>
            <span className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>
                {company.street}
                <br />
                {company.cityStateZip}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Licensing & disclosures (Review Section 9) */}
      <div className="border-t border-white/20">
        <div className="mx-auto max-w-7xl space-y-3 px-5 py-8 text-xs leading-relaxed text-white/85 lg:px-8">
          <p className="font-semibold text-white">
            {company.legalName} | NMLS #{company.nmls} | {company.address} |{" "}
            <a href={company.phoneHref} className="underline">
              {company.phone}
            </a>
          </p>
          <p>
            Licensed Mortgage Broker – Connecticut Department of Banking. NOT A
            LENDER OR CORRESPONDENT MORTGAGE LENDER.
          </p>
          <p>
            Licensed Mortgage Broker – Massachusetts Division of Banks, License
            #{company.maLicense}.
          </p>
          <p>
            Licensed Mortgage Broker – Florida Office of Financial Regulation
            {company.flLicense ? `, License #${company.flLicense}` : ""}.
          </p>
          <p>
            Registered Mortgage Broker – New York State Department of Financial
            Services, NMLS {company.nmls} / Registration #
            {company.nyDfsRegistration}. All mortgage loans arranged with third
            party providers.
          </p>
          {!NY_SITE_AUTHORIZED && (
            <p>
              This website has not been approved by the New York State
              Department of Financial Services and is not intended for New York
              consumers. New York residents, please contact us at{" "}
              <a href={company.phoneHref} className="underline">
                {company.phone}
              </a>{" "}
              or{" "}
              <a href={company.emailHref} className="underline">
                {company.email}
              </a>
              .
            </p>
          )}
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <EqualHousingIcon className="size-6 shrink-0" />
            <span className="font-semibold text-white">
              Equal Housing Opportunity.
            </span>
            <span>
              Verify our licenses at{" "}
              <a
                href={company.nmlsConsumerAccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                www.nmlsconsumeraccess.org
              </a>{" "}
              (NMLS #{company.nmls}).
            </span>
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
          </p>
          <p>{RATE_DISCLAIMER}</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/20 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </span>
        <span>Making homeownership a reality for generations to come.</span>
      </div>
    </footer>
  );
}
