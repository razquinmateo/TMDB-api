export default function MovieCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden animate-pulse">
      <div className="w-full h-72 bg-gray-300 dark:bg-gray-700" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full" />
        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-5/6" />
        <div className="h-6 w-20 bg-gray-400 dark:bg-gray-600 rounded" />
      </div>
    </div>
  );
}
