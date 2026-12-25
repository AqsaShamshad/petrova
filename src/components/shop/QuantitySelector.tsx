"use client";

import Icon from "@/components/Icon";

export default function QuantitySelector({
  quantity,
  setQuantity,
  max,
}: {
  quantity: number;
  setQuantity: (n: number) => void;
  max: number;
}) {
  return (
    <div className="flex items-center gap-4">
      <label className="text-lg font-semibold text-neutral-charcoal">Quantity:</label>
      <div className="flex items-center gap-2 border border-neutral-light rounded-lg">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={quantity <= 1}
          className="px-4 py-3 text-neutral-gray hover:text-neutral-charcoal disabled:opacity-30 transition-colors"
        >
          <Icon name="minus" className="w-4 h-4" />
        </button>
        <span className="w-12 text-center text-lg font-medium text-neutral-charcoal">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity(Math.min(max, quantity + 1))}
          disabled={quantity >= max}
          className="px-4 py-3 text-neutral-gray hover:text-neutral-charcoal disabled:opacity-30 transition-colors"
        >
          <Icon name="plus" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
