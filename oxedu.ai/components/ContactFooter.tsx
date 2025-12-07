"use client";

import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import NextImage from "next/image";
import Logo_image from "../public/Logo V2 Transparent.png";

export default function ContactFooter() {
  const { ref, isVisible } = useRevealOnScroll({ threshold: 0.2 });

  return (
    <footer
      ref={ref as React.RefObject<HTMLElement>}
      id="pricing"
      className="m-auto py-20 px-4 bg-[#0f0212] border-t border-white/10"
      aria-label="Contact and footer information"
    >
      {" "}
      <div className="grid md:grid-cols-2 items-center gap-6">
        {/* Left column */}
        <div
          className={`flex flex-col items-center transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <div className="flex flex-row items-center gap-3">
            <NextImage
              src={Logo_image}
              alt="OXEDU Logo"
              width={50}
              height={50}
            />
            <span className="text-3xl font-bold text-white text-center">
              OXEDU AI
            </span>
          </div>

          <p className="text-white/80 mt-3 text-center">
            Founded in June 2025, Oxedu AI team heats with you
          </p>

          <button
            className=" flex items-center justify-center px-6 py-3 rounded-full bg-linear-to-r from-[#7a2bb8] to-[#db83ff] text-white font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-offset-2"
            aria-label="Join the waitlist"
          >
            Contact Us
          </button>
          <div
            className={`mt-8 text-center transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="mailto:info@oxedu.ai"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 rounded px-2 py-1"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>Email: info@oxedu.ai</span>
            </a>
          </div>
        </div>

        {/* Right column: 3 sub-columns */}
        <div className="grid grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="poppins-semibold text-white">Product</h2>
            <p className="text-white/70">Features</p>
            <p className="text-white/70">Pricing</p>
            <p className="text-white/70">Template</p>
            <p className="text-white/70">API</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="poppins-semibold text-white">Resources</h2>
            <p className="text-white/70">Documentation</p>
            <p className="text-white/70">Tutorials</p>
            <p className="text-white/70">Blog</p>
            <p className="text-white/70">Community</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="poppins-semibold text-white">Company</h2>
            <p className="text-white/70">About</p>
            <p className="text-white/70">Career</p>
            <p className="text-white/70">Contact</p>
            <p className="text-white/70">Privacy</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
