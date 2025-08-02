import React from "react";

export default function MovieDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse text-gray-900 dark:text-white">
      {/* Título */}
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mx-auto mb-6"></div>

      {/* Imagen */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-300 dark:bg-gray-700 rounded-lg shadow-lg w-60 h-96" />
      </div>

      {/* Sinopsis */}
      <div className="mb-6">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 w-1/3 mb-3 rounded"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
        </div>
      </div>

      {/* Detalles extra */}
      <div className="space-y-4 mt-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3"
          ></div>
        ))}
      </div>

      {/* Botón */}
      <div className="mt-8 flex justify-center">
        <div className="h-10 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
    </div>
  );
}
