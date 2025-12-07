"use client";

import Logo from "./Logo";
import NextImage from "next/image";
import Logo_image from "../public/Logo V2 Transparent with text.png";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const features = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14v7M4 9v6a2 2 0 002 2h12a2 2 0 002-2V9"
        />
      </svg>
    ),
    text: "Core team from top global universities - Oxford, Cambridge, Imperial College London.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
        />
      </svg>
    ),
    text: "World's leading cross-cultural education platform, linking diverse international educational resources.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    text: "AI empowers education innovation, serving global learners, families and institutions.",
  },
];

export default function WhoAreWe() {
  const { ref, isVisible } = useRevealOnScroll({ threshold: 0.2 });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="features"
      className="h-auto flex flex-col justify-center pt-20 pb-10 px-4 bg-[#0f0212] items-center"
      aria-labelledby="who-are-we-title"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          id="who-are-we-title"
          className={`py-8 text-4xl md:text-5xl poppins-semibold text-white text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Who Are We
        </h2>

        <div className="grid md:grid-cols-3 items-center gap-6">
          {/* Left: Large Logo */}
          <div
            className={`flex flex-col items-center  transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
            style={{
              background:
                "radial-gradient(circle closest-side at center, #7a2bb8 0%, #2b063a 80%, #0f0212 100%)",
            }}
          >
            <NextImage
              src={Logo_image}
              alt="OXEDU Logo"
              width={300}
              height={300}
            />
          </div>

          {/* Right: Feature List */}
          <div
            className={`px-8 py-4 col-span-2 flex flex-col gap-8 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
            style={{
              background:
                "radial-gradient(circle 150px at center, #7a2bb8 0%, #2b063a 70%, #0f0212 100%)",
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-8 rounded-lg bg-[#2b063a]/30 hover:bg-[#2b063a]/50 transition-colors"
              >
                <div className="shrink-0 text-[#db83ff] mt-1">
                  {feature.icon}
                </div>
                <p className="text-white/78 text-lg leading-relaxed text-center">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
