import React from "react";

/**
 * Simple “Figo” intro screen for the flow demo.
 * - Speech bubble with bolded "Figo"
 * - Cute inline SVG fig illustration (no external assets needed)
 * - Next button (callback provided by parent)
 */
export default function FigoIntro({ onNext }) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-10">
      {/* Speech bubble */}
      <div className="max-w-[280px] mx-auto rounded-xl border border-black/80 bg-white shadow-[0_6px_0_rgba(0,0,0,0.35)] p-4">
        <p className="text-[15px] leading-snug text-gray-900">
          Hi, I’m <span className="font-bold">Figo</span>! Figs are one of the
          first plants cultivated by humans!
        </p>
      </div>

      {/* Fig illustration */}
      <div className="mt-6 flex justify-center">
        {/* Inline SVG so no asset file is needed */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="fgGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F8B4D9" />
              <stop offset="55%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#6D28D9" />
            </radialGradient>
          </defs>
          <g transform="translate(8,6)">
            {/* body */}
            <path
              d="M40 0c6 8 9 13 9 20 0 3 2 5 4 7 7 7 11 14 11 23 0 16-13 28-28 28S8 66 8 50c0-9 4-16 11-23 2-2 4-4 4-7 0-7 3-12 9-20 2-3 6-3 8 0Z"
              fill="url(#fgGrad)"
              stroke="#3B0764"
              strokeWidth="2"
            />
            {/* smile */}
            <path
              d="M26 50c3 4 7 4 10 0"
              fill="none"
              stroke="#2E1065"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* eyes */}
            <circle cx="24" cy="42" r="2.5" fill="#1F2937" />
            <circle cx="38" cy="42" r="2.5" fill="#1F2937" />
            {/* stem */}
            <path
              d="M38 6c4 2 8 2 10-2"
              fill="none"
              stroke="#14532D"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Next button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={onNext}
          className="min-w-[120px] rounded-full bg-black text-white text-sm font-medium py-2.5 active:scale-[0.99] transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}