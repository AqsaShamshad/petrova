export default function QuestionYesNo({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description?: string;
  value: null | boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <fieldset className="p-4 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
      <legend className="text-sm font-medium text-gray-900">{label}</legend>
      {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
      <div className="flex gap-3 mt-3">
        {["Yes", "No"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt === "Yes")}
            className={`px-4 py-1.5 text-sm rounded-md border transition ${
              value === (opt === "Yes")
                ? "bg-indigo-600 text-white border-transparent"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
