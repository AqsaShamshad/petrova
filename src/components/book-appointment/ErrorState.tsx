export default function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light">
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <div className="text-4xl mb-3">⚠️</div>
        <p className="text-neutral-gray mb-4">{message}</p>

        <button
          className="px-6 py-2 bg-primary text-white rounded-lg"
          onClick={onRetry}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
