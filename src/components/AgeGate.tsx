"use client";

import { useState } from "react";
import { CREATOR_NAME } from "@/lib/videos";

interface AgeGateProps {
  onVerified: () => void;
}

export default function AgeGate({ onVerified }: AgeGateProps) {
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");

    const m = parseInt(month);
    const d = parseInt(day);
    const y = parseInt(year);

    if (!m || !d || !y || m < 1 || m > 12 || d < 1 || d > 31 || y < 1900) {
      setError("Please enter a valid date of birth.");
      return;
    }

    if (!agreed) {
      setError("You must agree to the terms to continue.");
      return;
    }

    const dob = new Date(y, m - 1, d);
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const monthDiff = now.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
      age--;
    }

    if (age < 18) {
      setError("You must be 18 or older to access this content.");
      return;
    }

    localStorage.setItem("age_verified", "true");
    onVerified();
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-6">
      <div className="max-w-sm w-full">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {CREATOR_NAME}
          </h1>
          <p className="text-white/50 text-sm">Exclusive content</p>
        </div>

        {/* Age verification */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h2 className="text-white text-lg font-semibold mb-1">
            Age Verification
          </h2>
          <p className="text-white/50 text-sm mb-5">
            This site contains adult content. You must be 18+ to enter.
          </p>

          {/* Date of birth inputs */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              inputMode="numeric"
              placeholder="MM"
              maxLength={2}
              value={month}
              onChange={(e) => setMonth(e.target.value.replace(/\D/g, ""))}
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-3 text-white text-center text-lg placeholder:text-white/30 focus:outline-none focus:border-pink-500"
            />
            <input
              type="text"
              inputMode="numeric"
              placeholder="DD"
              maxLength={2}
              value={day}
              onChange={(e) => setDay(e.target.value.replace(/\D/g, ""))}
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-3 text-white text-center text-lg placeholder:text-white/30 focus:outline-none focus:border-pink-500"
            />
            <input
              type="text"
              inputMode="numeric"
              placeholder="YYYY"
              maxLength={4}
              value={year}
              onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-3 text-white text-center text-lg placeholder:text-white/30 focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Terms */}
          <label className="flex items-start gap-3 mb-5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-4 h-4 accent-pink-500"
            />
            <span className="text-white/60 text-xs leading-relaxed">
              I confirm I am 18 years of age or older and agree to the{" "}
              <span className="text-pink-400">Terms of Service</span> and{" "}
              <span className="text-pink-400">Privacy Policy</span>.
            </span>
          </label>

          {error && (
            <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-full text-lg transition-colors"
          >
            Enter
          </button>
        </div>

        <p className="text-white/30 text-xs text-center mt-6">
          By entering, you agree that you are of legal age in your jurisdiction.
        </p>
      </div>
    </div>
  );
}
