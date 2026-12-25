interface SubmitButtonProps {
  submitting: boolean;
  onSubmit: () => void;
  t: (key: string) => string;
}

export default function SubmitButton({
  submitting,
  onSubmit,
  t,
}: SubmitButtonProps) {
  return (
    <button
      onClick={onSubmit}
      disabled={submitting}
      className={`w-full py-4 rounded-xl font-semibold text-lg transition-all
        ${
          submitting
            ? "bg-primary/60 cursor-not-allowed text-white"
            : "bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg"
        }`}
    >
      {submitting ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>{t("processing")}</span>
        </div>
      ) : (
        t("submitPayment")
      )}
    </button>
  );
}
