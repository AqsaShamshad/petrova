"use client";

interface Props {
  label: string;
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
}

export default function FormField({ label, children, htmlFor, required }: Props) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-neutral-charcoal flex items-center"
      >
        <span className="w-2 h-4 bg-accent-teal rounded-full mr-2"></span>
        {label}
        {required && <span className="text-error ml-1">*</span>}
      </label>

      {children}
    </div>
  );
}
