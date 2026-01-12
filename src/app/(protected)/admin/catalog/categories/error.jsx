"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6 border-2 border-dashed border-red-200 rounded-lg bg-red-50">
      <h2 className="text-2xl font-semibold text-red-700">
        Something went wrong
      </h2>

      <p className="mt-2 text-red-600">
        {error?.message ||
          "An unexpected error occurred while loading the products."}
      </p>

      <div className="mt-6 flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          Try again
        </button>

        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          Hard Refresh
        </button>
      </div>
    </div>
  );
}
