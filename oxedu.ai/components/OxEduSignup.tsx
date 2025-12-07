"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import Logo_image from "../public/Logo V2 Transparent with text.png"; // put your logo at /public/logo.png
import Header from "@/components/Header";

export default function OxEduSignup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    occupation: "",
    terms: false,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const { name, value } = target;
    const type = target instanceof HTMLInputElement ? target.type : undefined;
    const checked =
      target instanceof HTMLInputElement ? target.checked : undefined;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.email) return alert("Please enter an email");
    if (!form.terms) return alert("Please accept the terms");
    alert("Submitted — replace this with real submit logic");
  };

  return (
    <div className="min-h-screen bg-[#0f0212] flex flex-col">
      {/* Nav */}
      <Header />

      {/* Hero + form */}
      <main className="flex-1 flex items-center justify-center pt-12 md:pt-20 pb-20">
        <div
          className="w-full max-w-3xl px-6 md:px-12"
          style={{
            background:
              "radial-gradient(circle 300px at center, #7a2bb8 0%, #2b063a 70%, #0f0212 100%)",
          }}
        >
          <div className="text-center flex flex-col items-center mb-8">
            <Image
              src={Logo_image}
              alt="logo"
              width={200}
              height={200}
              className="mx-auto"
            />
            <h1 className="mt-6 text-3xl md:text-4xl lg:text-5xl poppins-semibold text-white">
              Join OxEdu AI Priority Experience List
            </h1>
            <p className="mt-3 text-white/70 max-w-2xl mx-auto">
              Get first access to product beta testing, educational insights and
              exclusive benefits.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-[#120613]/60 border border-white/20 rounded-2xl p-4 shadow-inner backdrop-blur-lg space-y-8"
          >
            <div className="rounded-xl p-10 bg-linear-to-b from-[#0b0610]/30 to-transparent border border-white/6 shadow-lg m-4 md:m-6">
              <div className="flex flex-col gap-8">
                {/* Name row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* First name */}
                  <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3 w-full">
                    <svg
                      className="w-5 h-5 text-white opacity-90"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M12 12a4 4 0 100-8 4 4 0 000 8zM6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                      aria-label="First name"
                    />
                  </label>

                  {/* Last name */}
                  <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                    <svg
                      className="w-5 h-5 text-white opacity-90"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M12 12a4 4 0 100-8 4 4 0 000 8zM6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                      aria-label="Last name"
                    />
                  </label>
                </div>

                {/* Email */}

                <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                  <svg
                    className="w-5 h-5 text-white opacity-90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M16 12v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h8a2 2 0 012 2v1"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 8v6"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                    type="email"
                    aria-label="Email address"
                  />
                </label>

                {/* Phone */}
                <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                  <svg
                    className="w-5 h-5 text-white opacity-90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M2 8v13h20V8"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 3l-4 4-4-4"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone (optional)"
                    className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                    type="tel"
                    aria-label="Phone number"
                  />
                </label>

                {/* Passwords */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                    <svg
                      className="w-5 h-5 text-white opacity-90"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M12 11v2"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 11v2a7 7 0 0014 0v-2"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <input
                      name="password"
                      type="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create password"
                      className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                      aria-label="Create password"
                    />
                  </label>

                  <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                    <svg
                      className="w-5 h-5 text-white opacity-90"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M12 11v2"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 11v2a7 7 0 0014 0v-2"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <input
                      name="confirm"
                      type="password"
                      value={form.confirm}
                      onChange={handleChange}
                      placeholder="Confirm password"
                      className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                      aria-label="Confirm password"
                    />
                  </label>
                </div>

                {/* Occupation */}
                <label className="flex items-center gap-3 bg-[#0f0212]/60 border border-white/10 rounded-full px-4 py-3">
                  <svg
                    className="w-5 h-5 text-white opacity-90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect
                      x="3"
                      y="7"
                      width="18"
                      height="10"
                      rx="2"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 7l9 6 9-6"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <select
                    name="occupation"
                    value={form.occupation}
                    onChange={handleChange}
                    className="bg-transparent text-white placeholder-white/50 w-full outline-none"
                    aria-label="Occupation"
                  >
                    <option value="" className="text-black">
                      Select occupation
                    </option>
                    <option value="student" className="text-black">
                      Student
                    </option>
                    <option value="parent" className="text-black">
                      Parent
                    </option>
                    <option value="other" className="text-black">
                      Other
                    </option>
                  </select>
                </label>

                {/* Terms */}
                <div className="flex items-center gap-3">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    checked={form.terms}
                    onChange={handleChange}
                    className="w-4 h-4 rounded-md text-purple-500 bg-white/5 border-white/10"
                  />
                  <label htmlFor="terms" className="text-white/80 text-sm">
                    I understand the Terms &amp; Conditions
                  </label>
                </div>

                {/* CTA */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="inline-block px-10 py-3 rounded-full bg-linear-to-r from-[#7a2bb8] to-[#db83ff] text-white font-semibold text-lg shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-4 focus:ring-purple-400"
                  >
                    Join Now
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <footer className="pb-8 text-center text-white/50 text-sm">
        © {new Date().getFullYear()} OxEdu — All rights reserved
      </footer>
    </div>
  );
}
