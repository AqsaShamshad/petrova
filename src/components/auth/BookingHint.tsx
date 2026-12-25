"use client";

interface Props {
  onLoginClick: () => void;
}

export default function BookingHint({ onLoginClick }: Props) {
  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-xs rounded-xl bg-neutral-white shadow-lg border border-neutral-light p-4">
      <p className="text-sm text-neutral-charcoal font-medium">
        Sign in to book your appointment
      </p>

      <p className="mt-1 text-xs text-neutral-gray">
        Login is required before confirming a booking.
      </p>

      <button
        onClick={onLoginClick}
        className="mt-3 w-full rounded-lg bg-primary py-2 text-sm text-white hover:bg-primary-dark transition"
      >
        Sign in
      </button>
    </div>
  );
}
