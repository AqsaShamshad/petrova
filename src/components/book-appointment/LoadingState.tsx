export default function LoadingState({ message }: { message: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-light">
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-neutral-charcoal text-lg">{message}</p>
      </div>
    </div>
  );
}
