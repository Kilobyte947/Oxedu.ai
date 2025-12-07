"use client";

import { useState } from "react";
import Logo from "./Logo";
import NextImage from "next/image";
import Logo_image from "../public/Logo V2 (Bubbles) Transparent.png";
import ModalWaitlist from "./ModalWaitlist";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { ref, isVisible } = useRevealOnScroll({ threshold: 0.2 });
  const router = useRouter();

  return (
    <>
      <section
        ref={ref as React.RefObject<HTMLElement>}
        className="min-h-screen flex flex-col items-center justify-center px-4 pt-28 pb-0 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(circle closest-side at center, #7a2bb8 0%, #2b063a 80%, #0f0212 100%)",
        }}
        aria-label="Hero section"
      >
        {/* Subtle glow effect */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-purple-900/20 to-transparent pointer-events-none" />

        <div
          className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Logo */}
          <div
            className={`mb-8 flex justify-center transition-all duration-1000 delay-200 py-10 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <NextImage
              src={Logo_image}
              alt="OXEDU Logo"
              width={300}
              height={300}
            />
          </div>

          {/* Headline */}
          <h1
            className={`text-4xl md:text-8xl poppins-semibold tracking-normal text-white drop-shadow-lg mb-4 py-5 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            OXEDU
          </h1>
          <h2
            className={`text-3xl md:text-7xl poppins-regular tracking-tight text-white drop-shadow-lg mb-12 py-10 transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            AI Educational Agents
          </h2>

          {/* Subtext */}
          <p
            className={`mt-16 text-lg md:text-xl poppins-light text-white/78 mb-12 max-w-3xl mx-auto py-10 leading-relaxed transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            AI-powered education platform with emotional recognition and precise
            subject memory training. It enables highly collaborative learning,
            integrates global diverse educational concepts, and delivers
            fulfilling education to redefine learning methods.
          </p>

          {/* CTA Button */}
          <div
            className={`transition-all duration-1000 delay-600 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <button
              onClick={() => router.push("/signup")}
              className=" items-center px-4 py-2 rounded-full bg-linear-to-r from-[#7a2bb8] to-[#db83ff] text-white font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-transparent"
              aria-label="Join the waitlist"
            >
              Join The Waitlist
            </button>
          </div>
        </div>
      </section>

      <ModalWaitlist
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
