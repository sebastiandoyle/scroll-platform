"use client";

import { CREATOR_NAME } from "@/lib/videos";

interface SubscriptionWallProps {
  onClose: () => void;
  onSubscribed: () => void;
}

export default function SubscriptionWall({
  onClose,
  onSubscribed,
}: SubscriptionWallProps) {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl z-10"
      >
        &times;
      </button>

      <div className="w-full max-w-md bg-zinc-900 rounded-t-3xl sm:rounded-3xl p-8 border-t border-white/10 sm:border sm:border-white/10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
            {CREATOR_NAME[0]}
          </div>
          <h2 className="text-white text-2xl font-bold mb-1">
            Subscribe to {CREATOR_NAME}
          </h2>
          <p className="text-white/50 text-sm">
            Get unlimited access to all exclusive content
          </p>
        </div>

        {/* Benefits */}
        <div className="space-y-3 mb-6">
          {[
            "Unlimited video access",
            "New content every week",
            "Direct messages",
            "Cancel anytime",
          ].map((benefit) => (
            <div key={benefit} className="flex items-center gap-3">
              <span className="text-pink-500 text-sm">&#10003;</span>
              <span className="text-white/80 text-sm">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="bg-white/5 rounded-xl p-4 mb-6 text-center border border-white/10">
          <div className="text-white/50 text-sm">Monthly subscription</div>
          <div className="text-white text-3xl font-bold mt-1">
            $9.99<span className="text-lg text-white/50 font-normal">/mo</span>
          </div>
        </div>

        {/* Subscribe button — replace href with CCBill checkout URL */}
        <a
          href="#subscribe"
          onClick={(e) => {
            e.preventDefault();
            // TODO: Replace with CCBill/Segpay hosted checkout URL
            // For demo, simulate subscription
            onSubscribed();
          }}
          className="block w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-full text-lg text-center transition-colors mb-3"
        >
          Subscribe Now
        </a>

        {/* Crypto option */}
        <button
          onClick={() => {
            // TODO: NOWPayments crypto checkout
            onSubscribed();
          }}
          className="w-full bg-white/5 hover:bg-white/10 text-white/70 font-medium py-3 rounded-full text-sm text-center transition-colors border border-white/10"
        >
          Pay with Crypto
        </button>

        <p className="text-white/30 text-xs text-center mt-4">
          Secure payment processing. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
