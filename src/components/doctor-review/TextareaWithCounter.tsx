export default function TextareaWithCounter({
  label,
  description,
  value,
  onChange,
  maxLength,
  anonymous,
  setAnonymous,
}: {
  label: string;
  description?: string;
  value: string;
  onChange: (v: string) => void;
  maxLength: number;
  anonymous: boolean;
  setAnonymous: (v: boolean) => void;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-900">{label}</label>
      {description && <p className="text-xs text-gray-500 mb-2">{description}</p>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder="Share details about your experience..."
        className="w-full min-h-[120px] border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none shadow-sm"
      />
      <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="h-4 w-4"
          />
          <span>Post as Anonymous</span>
        </label>
        <span>
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}
