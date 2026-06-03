/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string; // Sizing class for the container
  showText?: boolean; // Whether to display 'SAHIL ARTISTRY SALON' text
  isDarkBackground?: boolean; // Changes scissors/comb color for visibility
  triangleColor?: string; // Inverted triangle color, defaults to #e05e26
}

export default function Logo({
  className = "w-12 h-12",
  showText = false,
  isDarkBackground = true,
  triangleColor = "#E06125"
}: LogoProps) {
  // Determine color of scissor/comb details
  const detailColor = isDarkBackground ? "#FDF7F0" : "#111111";

  return (
    <div className={`flex flex-col items-center justify-center ${showText ? 'space-y-3' : ''}`}>
      {/* Brand Icon SVG */}
      <svg
        id="salon-brand-svg"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* 1. Stylized Orange Inverted Triangle Outline */}
        <g id="orange-triangle-frame" stroke={triangleColor} strokeWidth="3" strokeLinecap="square">
          {/* Top-Left Horizontal Line */}
          <path d="M 15 25 L 34 25" />
          {/* Top-Right Horizontal Line */}
          <path d="M 66 25 L 85 25" />
          {/* Left Diagonal Segment */}
          <path d="M 15 25 L 30 51" />
          {/* Right Diagonal Segment */}
          <path d="M 85 25 L 70 51" />
          {/* Bottom V Caret Segment */}
          <path d="M 41 71 L 50 85 L 59 71" strokeWidth="3.5" />
        </g>

        {/* 2. Overlapping Black/White Shear & Combs */}
        <g id="scissors-comb-group" fill={detailColor} stroke={detailColor}>
          {/* Hair Comb */}
          {/* Spine handle */}
          <rect
            x="64"
            y="14"
            width="2.5"
            height="50"
            rx="0.5"
            stroke="none"
          />
          {/* 10 horizontal teeth pointing right */}
          {Array.from({ length: 10 }).map((_, i) => {
            const yPos = 16 + i * 3.2;
            return (
              <rect
                key={`tooth-${i}`}
                x="66.5"
                y={yPos}
                width="7.5"
                height="1.2"
                rx="0.2"
                stroke="none"
              />
            );
          })}

          {/* Hair Scissors */}
          {/* Left Ring (offset center around x=31, y=58) */}
          <circle
            cx="32"
            cy="58"
            r="7"
            strokeWidth="2.2"
            fill="none"
          />
          {/* Inside white rim helper for thicker luxurious line feel */}
          <circle
            cx="32"
            cy="58"
            r="4.2"
            strokeWidth="0.8"
            fill="none"
            opacity="0.8"
          />

          {/* Right Ring (offset center around x=51, y=58) */}
          <circle
            cx="50"
            cy="58"
            r="7"
            strokeWidth="2.2"
            fill="none"
          />
          <circle
            cx="50"
            cy="58"
            r="4.2"
            strokeWidth="0.8"
            fill="none"
            opacity="0.8"
          />

          {/* Shear Tang / Finger Rest on Left Ring */}
          <path
            d="M 27.5 62.5 Q 23.5 64.5 22.5 68.5"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Scissor Blades and handles */}
          {/* Pivot screw in center */}
          <circle
            cx="41"
            cy="42"
            r="1.8"
            strokeWidth="1"
            fill={isDarkBackground ? "#111111" : "#FDF7F0"}
          />

          {/* Handles linking rings to pivot */}
          <path
            d="M 34.5 52 L 40 43.5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 47.5 52 L 42 43.5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Left blade pointing up-left */}
          <path
            d="M 41 42 L 35 15 C 37 25, 39 34, 41 42 Z"
            strokeWidth="0.5"
          />
          {/* Right blade pointing up-right */}
          <path
            d="M 41 42 L 47 15 C 45 25, 43 34, 41 42 Z"
            strokeWidth="0.5"
          />
        </g>
      </svg>

      {/* Brand Text labels matching the image styling */}
      {showText && (
        <div className="text-center select-none" id="logo-text-header">
          <span className="font-serif text-[15px] sm:text-[17px] tracking-[0.25em] text-[#FDF7F0] font-bold block leading-none uppercase">
            SAHIL ARTISTRY
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-amber-500 block uppercase pt-1 font-medium font-sans">
            SALON
          </span>
        </div>
      )}
    </div>
  );
}
