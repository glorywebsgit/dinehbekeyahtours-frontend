export default function FullPageLoader({ text = 'Loading…' }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      <div className="mt-4 text-sm text-gray-600">{text}</div>
    </div>
  );
}

