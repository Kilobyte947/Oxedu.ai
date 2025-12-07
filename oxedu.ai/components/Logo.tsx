import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="OXEDU Logo"
    >
      {/* Open book shape */}
      <path
        d="M20 30 L50 20 L80 30 L80 70 L50 80 L20 70 Z"
        fill="url(#bookGradient)"
        stroke="url(#bookStroke)"
        strokeWidth="2"
      />
      {/* Book pages */}
      <path
        d="M25 35 L50 28 L75 35 L75 65 L50 72 L25 65 Z"
        fill="rgba(255,255,255,0.1)"
      />
      {/* Circuit lines */}
      <circle cx="35" cy="45" r="2" fill="#db83ff" />
      <circle cx="45" cy="50" r="2" fill="#db83ff" />
      <circle cx="55" cy="45" r="2" fill="#db83ff" />
      <circle cx="65" cy="50" r="2" fill="#db83ff" />
      {/* Connecting lines */}
      <line
        x1="35"
        y1="45"
        x2="45"
        y2="50"
        stroke="#db83ff"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <line
        x1="45"
        y1="50"
        x2="55"
        y2="45"
        stroke="#db83ff"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <line
        x1="55"
        y1="45"
        x2="65"
        y2="50"
        stroke="#db83ff"
        strokeWidth="1.5"
        opacity="0.6"
      />
      {/* Additional circuit nodes */}
      <circle cx="40" cy="60" r="1.5" fill="#7a2bb8" />
      <circle cx="60" cy="60" r="1.5" fill="#7a2bb8" />
      <line
        x1="40"
        y1="60"
        x2="60"
        y2="60"
        stroke="#7a2bb8"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* Gradients */}
      <defs>
        <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a2bb8" />
          <stop offset="100%" stopColor="#2b063a" />
        </linearGradient>
        <linearGradient id="bookStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#db83ff" />
          <stop offset="100%" stopColor="#7a2bb8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

