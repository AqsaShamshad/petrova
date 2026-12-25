export default function OptionSelector<T extends string>({
  label,
  description,
  options,
  selected,
  onSelect,
}: {
  label: string;
  description?: string;
  options: T[];
  selected: T | null;
  onSelect: (opt: T) => void;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-900">{label}</label>
      {description && <p className="text-xs text-gray-500 mb-3">{description}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className={`text-sm px-3 py-1.5 rounded-md border shadow-sm transition ${
              selected === opt
                ? "bg-indigo-600 text-white border-transparent"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
