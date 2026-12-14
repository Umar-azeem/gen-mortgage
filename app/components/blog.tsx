"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Clock,
  Shield,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Building2,
  Heart,
  Star,
  Award,
  TrendingUp,
  Zap,
} from "lucide-react";
import { company, yearsSinceFounding } from "@/lib/company";

export default function Blog() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const reasons = [
    {
      icon: Users,
      title: "Founded in 2005",
      description: `${yearsSinceFounding()} years helping Connecticut families finance their homes`,
    },
    {
      icon: Clock,
      title: "Clear Timelines",
      description: "We map out your closing timeline up front and keep you updated",
    },
    {
      icon: Shield,
      title: "Licensed & Registered",
      description: "NMLS #21779 · Licensed in CT, MA and FL; registered in NY",
    },
    {
      icon: Star,
      title: "Personalized Service",
      description: "Every client gets a dedicated loan advisor",
    },
  ];

  const questions = [
    [
      "Will I be qualified?",
      "It depends on your credit, income, assets and the program. We review your full picture before recommending anything.",
    ],
    [
      "How long will it take to close?",
      "Timelines vary by loan type, appraisal and title. We give you a realistic schedule at application and update you at each milestone.",
    ],
    [
      "What documents do I need?",
      "Typically recent pay stubs, W-2s or tax returns, bank statements and ID. Self-employed and investor programs differ, and we send you a checklist.",
    ],
    [
      "How much can I borrow?",
      "That comes down to your income, debts, down payment and the program's limits. Our calculator gives a starting point; we confirm the real number.",
    ],
  ];


  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <MessageCircle className="size-3.5" />
            Your trusted mortgage broker
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-.05em] sm:text-4xl lg:text-5xl">
            Excellence, transparency, and{" "}
            <span className="text-primary">honesty.</span>
          </h2>
        </div>


        {/* Main Content - Split Layout */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            {/* Experience Badge */}
            <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Award className="size-4" />
              Founded in 2005 in Manchester, CT
            </div>

            {/* Main Description */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-muted-foreground">
                We know what it is like to buy a home because we have been
                through it before. We make ourselves available to help you
                through every part of the mortgage process.
              </p>
              <p className="text-muted-foreground">
                Our goal is to make sure you are informed every step of the way
                and set up for long-term financial success.
              </p>
            </div>

            {/* Reasons Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/50 bg-card/50 p-4 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2 text-primary shrink-0">
                      <reason.icon className="size-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">{reason.title}</h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Questions */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                Common Questions We Answer
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {questions.map(([question, answer]) => (
                  <div key={question} className="text-sm">
                    <p className="flex items-center gap-2 font-medium">
                      <CheckCircle className="size-3.5 text-primary shrink-0" />
                      {question}
                    </p>
                    <p className="mt-1 pl-5 text-xs leading-relaxed text-muted-foreground">
                      {answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
              >
                Talk to an Expert
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/loan-programs"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary/30 bg-background/50 px-6 py-3.5 text-sm font-semibold transition-all hover:bg-primary/5 hover:border-primary"
              >
                Learn More
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Right Side - Image & Stats */}
          <div className="relative">
            {/* Main Image Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] relative bg-gradient-to-br from-primary/40 to-primary/20">
                <Image
                  src="/img/buy.png"
                  alt="Family celebrating new home"
                  fill
                  className="object-cover mix-blend-overlay"
                  priority
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
                <div className="absolute inset-0 bg-grid-pattern opacity-20" />
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/95 backdrop-blur-sm p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-green-500/10 p-1.5">
                      <CheckCircle className="size-3.5 text-green-500" />
                    </div>
                    <span className="text-xs font-medium">Founded 2005</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-primary">
                    {yearsSinceFounding()}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Years in business
                  </p>
                </div>
                <div className="rounded-2xl bg-white/95 backdrop-blur-sm p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-blue-500/10 p-1.5">
                      <Zap className="size-3.5 text-blue-500" />
                    </div>
                    <span className="text-xs font-medium">Licensed / registered</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-primary">4</p>
                  <p className="text-[10px] text-muted-foreground">
                    States: CT, MA, FL, NY
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <a
                href={company.nmlsConsumerAccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
              >
                <Shield className="size-4 text-primary" />
                <span>NMLS #{company.nmls}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="size-4 text-primary" />
                <span>CT · MA · FL · NY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
