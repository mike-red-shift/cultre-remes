import React, { useMemo, useState } from "react";

export default function EmailVerify({ onNext, onReturn }) {
  const [email, setEmail] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [userCode, setUserCode] = useState("");

  // Button states (purely for UX in the prototype)
  const canSend = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const isMatch = useMemo(() => sentCode && userCode && userCode === sentCode, [sentCode, userCode]);

  function handleSend() {
    // Generate a demo 6-digit code (no backend)
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setSentCode(code);
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* Heading + helper text */}
      <div>
        <div className="text-xl font-semibold text-gray-900">Enter your email</div>
        <p className="text-sm text-gray-700 mt-2">
          This address will be used for login in the future. An email with a confirmation code will be sent
          to your address to verify the account.
        </p>
      </div>

      {/* Email field + Send code */}
      <div className="mt-6">
        <label className="block text-sm font-semibold text-gray-800">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Example: name@gmail.com"
          className="mt-2 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          className={`mt-3 w-40 rounded-full py-2.5 text-sm font-medium transition ${
            canSend ? "bg-black text-white active:scale-[0.99]" : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Send code
        </button>

        {/* Demo helper – shows the generated code so you can proceed */}
        {sentCode && (
          <div className="mt-2 text-xs text-gray-500">
            <span className="font-medium">Demo:</span> code sent to <span className="font-medium">{email}</span> →{" "}
            <span className="font-mono">{sentCode}</span>
          </div>
        )}
      </div>

      {/* Verification code */}
      <div className="mt-8">
        <label className="block text-sm font-semibold text-gray-800">Verification code</label>
        <input
          inputMode="numeric"
          maxLength={6}
          value={userCode}
          onChange={(e) => setUserCode(e.target.value.replace(/\\D/g, ""))}
          placeholder="6-digit code"
          className="mt-2 w-full border border-gray-300 rounded-md px-3 py-2 text-sm tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
      </div>

      {/* Footer CTAs */}
      <div className="mt-16 flex items-center justify-between">
        <button
          onClick={onReturn}
          className="px-5 rounded-full py-2.5 bg-black text-white text-sm font-medium active:scale-[0.99] transition"
        >
          Return
        </button>
        <button
  onClick={onNext}
  className="px-5 rounded-full py-2.5 bg-black text-white text-sm font-medium active:scale-[0.99] transition"
>
  Next
</button>
      </div>
    </div>
  );
}