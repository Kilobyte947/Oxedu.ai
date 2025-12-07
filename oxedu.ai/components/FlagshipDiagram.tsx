"use client";

import { useState } from "react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import NextImage from "next/image";
import three_way_image from "../public/Three-Way Model.png";
import test_image from "../public/Logo Blue BG.png";

interface NodeProps {
  x: number;
  y: number;
  label: string;
  icon: React.ReactNode;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function DiagramNode({
  x,
  y,
  label,
  icon,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}: NodeProps) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="cursor-pointer transition-transform duration-300"
      style={{ transform: isHovered ? "scale(1.06)" : "scale(1)" }}
    >
      <circle
        r="60"
        fill="url(#nodeGradient)"
        stroke="url(#nodeStroke)"
        strokeWidth="2"
        filter={isHovered ? "url(#glow)" : undefined}
      />
      <foreignObject x="-25" y="-25" width="50" height="50">
        <div className="flex items-center justify-center h-full text-white">
          {icon}
        </div>
      </foreignObject>
      <text
        x="0"
        y="85"
        textAnchor="middle"
        className="fill-white text-sm font-medium"
        fill="white"
      >
        {label}
      </text>
    </g>
  );
}

export default function FlagshipDiagram() {
  const { ref, isVisible } = useRevealOnScroll({ threshold: 0.2 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Triangle vertices (equilateral triangle)
  const centerX = 200;
  const centerY = 200;
  const radius = 140;

  const nodes = [
    {
      id: "ai",
      angle: -Math.PI / 2, // Top
      label: "",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
        </svg>
      ),
    },
    {
      id: "guidance",
      angle: (7 * Math.PI) / 6, // Bottom left
      label: "Scientific Guidance",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
    },
    {
      id: "support",
      angle: (11 * Math.PI) / 6, // Bottom right
      label: "Emotional Support",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
    },
  ];

  const nodePositions = nodes.map((node) => ({
    ...node,
    x: centerX + radius * Math.cos(node.angle),
    y: centerY + radius * Math.sin(node.angle),
  }));

  // Mobile card data
  const mobileCards = [
    {
      id: "guidance",
      title: "Scientific Guidance",
      icon: nodePositions[1].icon,
    },
    {
      id: "ai",
      title: "AI Agent",
      icon: nodePositions[0].icon,
    },
    {
      id: "support",
      title: "Emotional Support",
      icon: nodePositions[2].icon,
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="workflow"
      className="h-auto flex flex-col justify-center py-20 px-4 bg-[#0f0212] items-center pt-20"
      aria-labelledby="flagship-title"
    >
      <div className="container mx-auto max-w-4xl py-10">
        <h2
          id="flagship-title"
          className={`text-4xl md:text-5xl poppins-semibold text-white text-center mb-4 transition-all duration-1000 py-10 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Our Upcoming Flagship Solution
        </h2>
        <p
          className={`text-xl text-white/78 text-center max-w-4xl mb-12 transition-all duration-1000 delay-100 py-10 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          The most fulfilling intelligent agent for family education and
          emotional companionship.
        </p>

        {/* Desktop: Triangle Diagram */}
        <div
          className={`md:block transition-all duration-1000 delay-200 py-10 `}
        >
          <div
            className="flex justify-center my-12"
            style={{
              background:
                "radial-gradient(circle 200px at center, #7a2bb8 0%, #2b063a 70%, #0f0212 100%)",
            }}
          >
            <img
              src="/Three-Way Model.png"
              alt="three way image"
              width={500}
              height={250}
            />
          </div>
        </div>

        {/* Mobile: Stacked Cards */}
        <div
          className={`md:hidden space-y-6 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {mobileCards.map((card, index) => (
            <div key={card.id} className="flex items-center gap-4">
              <div className="shrink-0 w-16 h-16 rounded-full bg-linear-to-r from-[#7a2bb8] to-[#db83ff] flex items-center justify-center text-white">
                {card.icon}
              </div>
              <div className="flex-1 p-4 rounded-lg bg-[#2b063a]/30 border border-purple-500/30">
                <h3 className="text-white font-semibold text-lg">
                  {card.title}
                </h3>
              </div>
              {index < mobileCards.length - 1 && (
                <div className="absolute left-8 top-full w-0.5 h-6 bg-purple-500/50" />
              )}
            </div>
          ))}
        </div>

        {/* Description */}
        <div
          className={`mt-12 text-center max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-lg font-semibold text-white mb-4 py-10">
            Pioneering the "Parent-AI-Student" tripartite synergy model.
          </p>
          <p className="text-white/78 text-lg leading-relaxed py-10">
            AI builds a two-way communication bridge, enabling parents to
            provide scientific guidance and students to actively express
            themselves, making parent-child interactions more efficient.
          </p>
        </div>
      </div>
    </section>
  );
}
