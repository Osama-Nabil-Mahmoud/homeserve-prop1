"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        عذراً، حدث خطأ ما!
        <span className="block text-sm text-gray-500 font-normal mt-2">Something went wrong.</span>
      </h2>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors"
      >
        إعادة المحاولة / Try Again
      </button>
    </div>
  );
}