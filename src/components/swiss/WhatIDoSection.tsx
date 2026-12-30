"use client";

import {
  BrainCircuit,
  Database,
  Languages,
  Layers,
  Layout,
} from "lucide-react";

const SERVICES = [
  {
    icon: Layers,
    title: "FULL-STACK WEB",
    description:
      "End-to-end applications built with React, Next.js, Node.js, Express, and PHP with role-based auth and clean APIs.",
  },
  {
    icon: BrainCircuit,
    title: "APPLIED AI & ML",
    description:
      "Data-driven matching and predictive systems powered by Python, scikit-learn, Pandas, and Streamlit interfaces.",
  },
  {
    icon: Languages,
    title: "NLP & DEEP LEARNING",
    description:
      "Sequence-to-sequence RNN and GRU architectures benchmarked on parallel English–Nepali translation corpora.",
  },
  {
    icon: Database,
    title: "DATABASE SYSTEMS",
    description:
      "Normalized relational schemas and real-time cloud stores across MySQL, JDBC, Supabase PostgreSQL, and Firestore.",
  },
  {
    icon: Layout,
    title: "UI & FRONTEND",
    description:
      "Responsive interfaces with tight editorial typography, structured layouts, and thoughtful client-side state logic.",
  },
];

export function WhatIDoSection() {
  return (
    <section
      id="what-i-do"
      className="border-b border-[#3A2420] bg-[#0D0D0D] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 space-y-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#EDE7DD]">
            WHAT I DO
          </h2>
          <div className="mt-2 w-14 h-[2px] bg-[#8C3B2B]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="swiss-card p-6 flex flex-col justify-between gap-5"
              >
                <Icon
                  className="w-6 h-6 text-[#8C3B2B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl uppercase tracking-wide text-[#EDE7DD]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#9A9590]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
