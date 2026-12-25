"use client";

import LoginForm from "./LoginForm";

export default function LoginModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-1">
          Sign in to continue
        </h2>

        <p className="mb-4 text-sm text-neutral-gray">
          Please sign in to book your appointment.
        </p>

        <LoginForm onSuccess={onSuccess} />
      </div>
    </div>
  );
}
