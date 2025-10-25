import React, { useState } from "react";

export default function Landing({ onSignUp, onLogIn }) {
  const [lang, setLang] = useState("en");

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* Logo */}
      <div className="w-28 h-28 bg-gray-200 rounded-md mx-auto mb-4 flex items-center justify-center text-xs text-gray-600">
        Logo
      </div>

      {/* Title + version + tagline */}
      <div className="text-center">
        <div className="text-2xl font-semibold text-gray-900">Culturemes</div>
        <div className="text-xs font-semibold text-gray-600 mt-1">ver 1.0</div>
        <div className="text-sm text-gray-700 mt-3">
          Be the bridge between cultures!
        </div>
      </div>

      {/* Language */}
      <div className="mt-8">
        <div className="text-sm font-semibold text-gray-800">Preferred language</div>
        <div className="mt-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <option value="en">English</option>
            <option value="es">Español (Spanish)</option>
            <option value="fr">Français (French)</option>
            <option value="de">Deutsch (German)</option>
            <option value="ar">العربية (Arabic)</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="zh">中文 (Chinese)</option>
          </select>
        </div>
      </div>

      {/* Terms */}
      <div className="mt-6 text-sm text-gray-700">
        You must be at least <span className="font-semibold">18</span> years old to use Culturemes.
        By creating an account, you agree to our <span className="font-semibold">Terms and Conditions</span>.
      </div>

      {/* CTA buttons */}
      <div className="mt-8 space-y-3">
        <button
          onClick={onSignUp}
          className="w-full bg-black text-white rounded-full py-3 text-sm font-medium active:scale-[0.99] transition"
        >
          Sign up
        </button>
        <button
          onClick={onLogIn}
          className="w-full bg-black text-white rounded-full py-3 text-sm font-medium active:scale-[0.99] transition"
        >
          Log in
        </button>
      </div>

      <div className="h-6" />
    </div>
  );
}