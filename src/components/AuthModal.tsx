"use client";

import { useEffect } from "react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  // lock scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-neutral-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl bg-neutral-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-neutral-charcoal">
            Sign in required
          </h2>
          <p className="mt-1 text-sm text-neutral-gray">
            Please sign in to book your appointment.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            className="w-full rounded-xl bg-primary py-3 text-white font-medium hover:bg-primary-dark transition"
          >
            Continue with Google
          </button>

          <button
            className="w-full rounded-xl border border-neutral-gray py-3 text-neutral-charcoal font-medium hover:bg-neutral-light transition"
          >
            Continue with Email
          </button>
        </div>

        {/* Footer */}
        <p className="mt-4 text-center text-xs text-neutral-gray">
          By continuing, you agree to our Terms & Privacy Policy.
        </p>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-neutral-gray hover:text-neutral-black"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
