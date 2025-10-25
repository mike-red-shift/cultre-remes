import React from "react";

export default function AccountReady({ onContinue }) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-10 text-center">
      <div className="text-2xl font-semibold text-gray-900 mb-3">Welcome aboard!</div>
      <p className="text-gray-700 text-sm leading-relaxed mb-8">
        Your account has been verified. You can now start exploring Culturemes.
      </p>

      <button
        onClick={onContinue}
        className="w-40 mx-auto block rounded-full bg-black text-white text-sm font-medium py-2.5 active:scale-[0.99] transition"
      >
        Continue
      </button>
    </div>
  );
}